FROM ghcr.io/pnpm/pnpm:11
RUN pnpm runtime set node 22 -g

WORKDIR /app

COPY package.json ./
COPY ./pnpm-lock.yaml ./
COPY ./index.ts ./
COPY ./tsconfig.json ./


RUN pnpm install --frozen-lockfile

COPY . .

CMD ["pnpm", "ts-node", "index.ts"]
