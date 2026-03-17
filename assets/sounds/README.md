# 🔔 Suono Notifiche Lunari

## Informazioni sul Suono

**File**: `mystical.wav`  
**Durata**: 2 secondi  
**Frequenza Base**: 528 Hz (Miracle Tone)  
**Tipo**: Campanello cosmico con armoniche

## Caratteristiche Tecniche

- **Sample Rate**: 44.1 kHz
- **Bit Depth**: 16-bit PCM
- **Canali**: Mono
- **Dimensione**: ~173 KB

## Descrizione

Questo suono è stato **generato sinteticamente** usando onde sinusoidali pure e armoniche, creando un effetto simile a:
- Un campanello zen/tibetano
- Un gong cosmico
- Un carillon mistico

### Composizione Armonica

Il suono è composto da:
1. **Fondamentale**: 528 Hz (frequenza "miracolosa")
2. **Armoniche superiori**: 1056 Hz, 1584 Hz, 2217.6 Hz, 2851.2 Hz
3. **Sub-armonico**: 264 Hz (per profondità)
4. **Riverbero simulato**: Delay a 50ms e 100ms

### Envelope (Dinamica)

- **Attack**: 50ms (attacco rapido)
- **Sustain**: Mantiene per 30% della durata
- **Decay**: Decadimento esponenziale smooth
- **Release**: Fade out finale di 500ms

## Perché 528 Hz?

La frequenza di 528 Hz è nota come:
- **"Miracle Tone"** (Tono del Miracolo)
- **"Love Frequency"** (Frequenza dell'Amore)
- Parte delle frequenze Solfeggio antiche
- Associata a guarigione, equilibrio e trasformazione
- Perfetta per un'app spirituale/mistica come Lunari

## Licenza & Copyright

✅ **Completamente Royalty-Free**
- Generato al 100% sinteticamente con codice Python
- Nessun campionamento di musica esistente
- Nessun copyright di terze parti
- Libero per uso commerciale
- Non richiede attribuzione

## Come Sostituire (Opzionale)

Se vuoi usare un suono diverso:

1. Trova un file audio WAV o MP3 royalty-free
2. Sostituisci `/app/frontend/assets/sounds/mystical.wav`
3. Assicurati che:
   - Durata: 1-3 secondi
   - Non troppo forte
   - Formato: WAV o MP3
   - Sample rate: 44.1 kHz raccomandato

## Script di Generazione

Lo script Python usato per generare questo suono si trova in:
`/app/backend/generate_mystical_sound.py`

Puoi modificarlo per:
- Cambiare frequenza base
- Aggiungere più armoniche
- Modificare la durata
- Cambiare l'envelope

## Test del Suono

Per testare il suono su dispositivi mobili:
1. Completa l'onboarding nell'app
2. Le notifiche verranno schedulate automaticamente
3. Puoi anche forzare una notifica di test modificando l'orario nel codice

## Note Tecniche

- **iOS**: Supporta WAV, MP3, CAF
- **Android**: Supporta WAV, MP3, OGG
- **Web**: Il suono funziona ma con limitazioni del browser
- **Volume**: Controllato dalle impostazioni di sistema

---

**Creato per Lunari 🌙**  
Generato con algoritmi di sintesi audio  
100% Royalty-Free & Open Source
