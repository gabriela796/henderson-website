# Local preview / container build of the Henderson Associates static site.
# Mirrors the Netlify publish: assemble a clean dist/ via the same prepare
# script Netlify runs (excludes docs/, tests/, scripts/, confidential reports),
# then serve it with nginx.

FROM debian:bookworm-slim AS build
WORKDIR /src
COPY . .
RUN bash scripts/netlify-prepare.sh

FROM nginx:alpine
# Serve the assembled site
COPY --from=build /src/dist /usr/share/nginx/html
# Nicer static routing: allow /about-us to resolve to about-us.html, etc.
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / { try_files $uri $uri.html $uri/ =404; }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
