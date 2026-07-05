#!/bin/sh
set -e

node server.js &

exec nginx -g "daemon off;"
