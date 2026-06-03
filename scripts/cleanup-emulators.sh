#!/usr/bin/env bash
# Libera le porte degli emulatori Firebase prima di una run di test.
#
# Perché serve: quando un `firebase emulators:start` viene interrotto
# bruscamente (Ctrl-C, run e2e fallita, timeout), il processo figlio `java`
# di Firestore resta orfano e continua a tenere la porta 8081, facendo
# fallire l'avvio successivo con "Could not start Firestore Emulator,
# port taken". Questo script termina gli emulatori (orfani o no) così la
# run di test parte sempre da uno stato pulito.
#
# Nota: usato come hook `pretest:*`, quindi esce SEMPRE 0 — un pkill senza
# match non deve abortire i test.

pkill -f cloud-firestore-emulator 2>/dev/null || true
pkill -f 'firebase emulators'     2>/dev/null || true

# Lascia il tempo al SO di rilasciare i socket (8081 Firestore, 9099 Auth,
# 9150 websocket) prima che Playwright/firebase riavvii gli emulatori.
sleep 1

exit 0
