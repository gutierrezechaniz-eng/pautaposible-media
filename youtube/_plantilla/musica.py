# Música y efectos suaves bajo la voz de las minipelículas (todo sintetizado aquí: sin música de terceros).
# Uso: python3 musica.py <carpeta con voz.wav, tiempos.json y cortes.json>  ->  mezcla.wav
# Pad de acordes + arpegio suave a 100 ppm, un «whoosh» en cada corte de plano y la música más baja mientras se habla.
import sys, json, subprocess, numpy as np, soundfile as sf

d = sys.argv[1]
voz, SR = sf.read(d + '/voz.wav', dtype='float32')
cortes = json.load(open(d + '/cortes.json'))
n = len(voz); t = np.arange(n) / SR
rng = np.random.default_rng(7)

def nota(m):  # midi -> Hz
    return 440 * 2 ** ((m - 69) / 12)

# Progresión (I-V-vi-IV en do, cálida y luminosa), 2,4 s por acorde
ACORDES = [[48, 55, 60, 64], [43, 55, 59, 62], [45, 52, 57, 60], [41, 53, 57, 60]]
DUR = 2.4
pad = np.zeros(n, np.float32)
for i in range(int(t[-1] / DUR) + 1):
    a, b = int(i * DUR * SR), min(n, int((i + 1) * DUR * SR + 0.4 * SR))
    if a >= n: break
    tt = np.arange(b - a) / SR
    env = np.minimum(1, tt / 0.5) * np.minimum(1, np.maximum(0, (b - a) / SR - tt) / 0.5)
    for m in ACORDES[i % 4]:
        f = nota(m)
        pad[a:b] += (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.003 * tt)) * env * 0.12
# Arpegio: corcheas a 100 ppm (0,3 s), notas del acorde una octava arriba
arp = np.zeros(n, np.float32)
paso = 0.3
for k in range(int(t[-1] / paso)):
    a = int(k * paso * SR)
    ac = ACORDES[int(k * paso / DUR) % 4]
    f = nota(ac[1 + k % 3] + 12)
    L = min(n - a, int(0.45 * SR)); tt = np.arange(L) / SR
    arp[a:a + L] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9) * (0.22 if k % 4 == 0 else 0.14)
# Whoosh en cada corte: ruido filtrado que sube y baja en 0,35 s
fx = np.zeros(n, np.float32)
for c in cortes[1:]:
    a = int(max(0, c - 0.18) * SR); L = min(n - a, int(0.38 * SR))
    if L <= 0: continue
    ruido = rng.standard_normal(L).astype(np.float32)
    ruido = np.convolve(ruido, np.ones(12) / 12, mode='same')  # paso bajo sencillo
    tt = np.arange(L) / L
    fx[a:a + L] += ruido * np.sin(np.pi * tt) ** 2 * 0.5

mus = pad + arp
mus /= max(1e-6, np.abs(mus).max())
# Ducking: con voz, la música a -24 dB; sin voz, a -16 dB
hop = SR // 50
rms = np.array([np.sqrt((voz[k:k + hop] ** 2).mean()) for k in range(0, n, hop)])
habla = (rms > 0.02).astype(np.float32)
hs = np.convolve(habla, np.ones(15) / 15, mode='same')
g = np.repeat(10 ** (-16 / 20) + (10 ** (-24 / 20) - 10 ** (-16 / 20)) * np.clip(hs, 0, 1), hop)[:n]
mezcla = voz + mus * g + fx * 10 ** (-26 / 20)
# Fundido de la música al final
fin = int(1.2 * SR); mezcla[-fin:] = voz[-fin:] + (mezcla[-fin:] - voz[-fin:]) * np.linspace(1, 0, fin)
sf.write(d + '/mezcla-bruta.wav', mezcla.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d + '/mezcla-bruta.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', d + '/mezcla.wav'], check=True)
print('mezcla lista', round(n / SR, 1), 's')
