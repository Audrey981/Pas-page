#!/usr/bin/env bash
# Vérifie l'identité du serveur OVH avant l'envoi du site (aucun mot de passe utilisé ici).
# Le serveur présente sa clé ; elle n'est acceptée que si son empreinte est celle publiée par OVH :
# https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/ssh-on-webhosting (section « fingerprint »)
# Si OVH renouvelle ses clés (dernière fois : 28/12/2026), recopier ci-dessous les nouvelles
# empreintes depuis cette page officielle, jamais depuis un message d'erreur.
set -euo pipefail
SERVEUR="ftp.cluster121.hosting.ovh.net"
EMPREINTES="
SHA256:m3AUlCbIjvWSFXcLFfPaFVEutsocwdnj31UEzg77eF0
SHA256:9TGupYMOxe2EPYI8jaWMY10TjbIl4geyH5mETKx6Adw
"
install -m 700 -d ~/.ssh
: > ~/.ssh/known_hosts
cles=$(mktemp)
for essai in 1 2 3; do
  ssh-keyscan -T 15 -t ed25519,rsa "$SERVEUR" 2>/dev/null > "$cles" || true
  [ -s "$cles" ] && break
  sleep 5
done
while read -r ligne; do
  case "$ligne" in ''|'#'*) continue ;; esac
  empreinte=$(printf '%s\n' "$ligne" | ssh-keygen -lf - | awk '{ print $2 }')
  if grep -qxF -- "$empreinte" <<< "$EMPREINTES"; then
    printf '%s\n' "$ligne" >> ~/.ssh/known_hosts
    echo "Clé reconnue : $empreinte"
  else
    echo "::error::Clé inconnue présentée par $SERVEUR : $empreinte"
    exit 1
  fi
done < "$cles"
if [ ! -s ~/.ssh/known_hosts ]; then
  echo "::error::$SERVEUR n'a présenté aucune clé (serveur injoignable ?)."
  exit 1
fi
chmod 600 ~/.ssh/known_hosts
