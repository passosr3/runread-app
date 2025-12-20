# Guia de Implantação e Configuração - RunRead

Este guia detalha os passos para implantar (fazer o deploy) da aplicação Next.js em uma VPS (Servidor Virtual Privado) e configurar o PocketBase como backend.

## Sumário

1.  [Pré-requisitos](#1-pré-requisitos)
2.  [Configurando o PocketBase na VPS (Produção)](#2-configurando-o-pocketbase-na-vps-produção)
3.  [Executando o PocketBase (Desenvolvimento Local)](#3-executando-o-pocketbase-desenvolvimento-local)
4.  [Configurando e Implantando a Aplicação Next.js (RunRead)](#4-configurando-e-implantando-a-aplicação-nextjs-runread)
5.  [Configurando um Reverse Proxy (NGINX)](#5-configurando-um-reverse-proxy-nginx)
6.  [Considerações Finais e Manutenção](#6-considerações-finais-e-manutenção)

---

### 1. Pré-requisitos

Antes de começar, você precisa de:

-   Uma VPS com acesso `ssh` (Ex: DigitalOcean, Vultr, AWS EC2, etc.). Este guia usará comandos para sistemas baseados em Linux (Ubuntu/Debian).
-   Um nome de domínio (ex: `meurunread.com`) apontado para o endereço de IP da sua VPS.
-   `Node.js` (versão 20 ou superior) e `npm` instalados na sua VPS e na sua máquina local.
-   `NGINX` instalado na sua VPS para atuar como reverse proxy.

---

### 2. Configurando o PocketBase na VPS (Produção)

O PocketBase funcionará como nosso banco de dados, sistema de autenticação e armazenamento de arquivos em produção.

#### a. Download e Instalação

1.  **Acesse sua VPS via SSH:**
    ```bash
    ssh usuario@seu_endereco_de_ip
    ```

2.  **Crie um diretório para o PocketBase e navegue até ele:**
    ```bash
    mkdir -p /opt/pocketbase
    cd /opt/pocketbase
    ```

3.  **Baixe e descompacte o PocketBase:**
    (Verifique no [site oficial](https://pocketbase.io/docs/) a última versão disponível)
    ```bash
    wget https://github.com/pocketbase/pocketbase/releases/download/v0.21.3/pocketbase_0.21.3_linux_amd64.zip
    unzip pocketbase_0.21.3_linux_amd64.zip
    ```

#### b. Criando um Serviço com `systemd`

Para garantir que o PocketBase inicie automaticamente com o servidor e reinicie em caso de falhas, vamos criar um serviço.

1.  **Crie o arquivo de serviço:**
    ```bash
    sudo nano /etc/systemd/system/pocketbase.service
    ```

2.  **Cole o seguinte conteúdo no arquivo:**
    (Substitua `/opt/pocketbase` se você escolheu outro diretório)
    ```ini
    [Unit]
    Description=PocketBase

    [Service]
    Type=simple
    User=root  # Ou um usuário dedicado sem privilégios
    Group=root # Ou um grupo dedicado
    ExecStart=/opt/pocketbase/pocketbase serve --http="127.0.0.1:8090"
    Restart=always
    RestartSec=5s

    [Install]
    WantedBy=multi-user.target
    ```
    *Nota: Usamos `--http="127.0.0.1:8090"` para que o PocketBase só seja acessível localmente. O acesso externo será gerenciado pelo NGINX.*

3.  **Habilite e inicie o serviço:**
    ```bash
    sudo systemctl daemon-reload
    sudo systemctl enable pocketbase
    sudo systemctl start pocketbase
    ```

4.  **Verifique o status do serviço:**
    ```bash
    sudo systemctl status pocketbase
    ```
    Você deve ver uma saída indicando que o serviço está `active (running)`.

#### c. Configuração Inicial do PocketBase

-   Agora, o PocketBase está rodando, mas só é acessível de dentro da VPS. Vamos configurar o NGINX (seção 5) para expor a Admin UI e a API.
-   Depois de configurar o NGINX, acesse `http://sua_vps_ip/pb/_/` ou `https://seu_dominio.com/pb/_/` para criar sua conta de administrador e **criar as collections** conforme o guia.

---

### 3. Executando o PocketBase (Desenvolvimento Local)

Para desenvolver e testar a aplicação na sua máquina local, você precisa executar o PocketBase de uma forma que ele aceite requisições do seu servidor de desenvolvimento Next.js.

1.  **Baixe o PocketBase** para o seu sistema operacional na sua máquina local.

2.  **Navegue até a pasta** onde você descompactou o PocketBase via terminal.

3.  **Inicie o servidor com o comando abaixo:**
    ```bash
    ./pocketbase serve --http="127.0.0.1:8090" --origins="http://localhost:9002"
    ```
    -   A flag `--origins="http://localhost:9002"` é **CRUCIAL**. Ela autoriza o seu app Next.js (rodando em `http://localhost:9002`) a fazer requisições para o PocketBase, evitando erros de **CORS** (Cross-Origin Resource Sharing), especialmente ao fazer upload de arquivos.
    -   Se você alterou a porta no script `dev` do `package.json`, ajuste a URL na flag `--origins` accordingly.

---

### 4. Configurando e Implantando a Aplicação Next.js (RunRead)

#### a. Clone o Projeto na VPS

1.  **Navegue até um diretório de sua escolha (ex: `/var/www`) e clone seu projeto:**
    ```bash
    cd /var/www
    git clone <URL_DO_SEU_REPOSITORIO_GIT> runread
    cd runread
    ```

#### b. Configuração das Variáveis de Ambiente

As chaves de API e URLs devem ser gerenciadas por variáveis de ambiente, nunca diretamente no código.

1.  **Crie um arquivo `.env.local` na raiz do seu projeto Next.js:**
    ```bash
    nano .env.local
    ```

2.  **Adicione a URL do seu PocketBase:**
    -   Para **desenvolvimento local**, use a URL local: `NEXT_PUBLIC_POCKETBASE_URL=http://127.0.0.1:8090`
    -   Para **produção na VPS**, use a URL pública que você configurará com o NGINX: `NEXT_PUBLIC_POCKETBASE_URL=https://seu_dominio.com/pb`

    ```env
    # .env.local (Exemplo para produção)
    NEXT_PUBLIC_POCKETBASE_URL=https://seu_dominio.com/pb
    ```

    *Importante: `NEXT_PUBLIC_` permite que esta variável seja acessada no código do frontend (client-side).*

#### c. Instalação de Dependências e Build

1.  **Instale os pacotes do projeto:**
    ```bash
    npm install
    ```

2.  **Faça o build da aplicação para produção:**
    ```bash
    npm run build
    ```
    Isso criará uma versão otimizada da sua aplicação no diretório `.next`.

#### d. Executando a Aplicação com PM2

PM2 é um gerenciador de processos para aplicações Node.js que mantém a aplicação viva e facilita o gerenciamento.

1.  **Instale o PM2 globalmente:**
    ```bash
    sudo npm install -g pm2
    ```

2.  **Inicie sua aplicação Next.js com PM2:**
    ```bash
    pm2 start npm --name "runread-app" -- start
    ```
    -   `--name "runread-app"`: Dá um nome fácil de lembrar ao processo.
    -   `-- start`: Executa o script `start` do seu `package.json` (`next start`).

3.  **Configure o PM2 para iniciar com o servidor:**
    ```bash
    pm2 startup
    # Siga as instruções que o comando acima fornecer
    pm2 save
    ```

---

### 5. Configurando um Reverse Proxy (NGINX)

O NGINX irá direcionar o tráfego do seu domínio para as aplicações corretas (RunRead e PocketBase) e gerenciar o SSL.

1.  **Crie um arquivo de configuração para seu site no NGINX:**
    ```bash
    sudo nano /etc/nginx/sites-available/runread
    ```

2.  **Cole a configuração abaixo, substituindo `seu_dominio.com`:**
    ```nginx
    server {
        listen 80;
        server_name seu_dominio.com www.seu_dominio.com;

        # Redireciona HTTP para HTTPS
        location / {
            return 301 https://$host$request_uri;
        }
    }

    server {
        listen 443 ssl http2;
        server_name seu_dominio.com www.seu_dominio.com;

        # Caminhos para seus certificados SSL (obtidos com Certbot)
        ssl_certificate /etc/letsencrypt/live/seu_dominio.com/fullchain.pem;
        ssl_certificate_key /etc/letsencrypt/live/seu_dominio.com/privkey.pem;
        include /etc/letsencrypt/options-ssl-nginx.conf;
        ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

        # IMPORTANTE: Aumentar o limite de upload de arquivos
        client_max_body_size 600M;

        # Rota para a API e Admin UI do PocketBase
        location /pb/ {
            proxy_pass http://127.0.0.1:8090/;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header Host $http_host;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "Upgrade";
            proxy_redirect off;
        }

        # Rota principal para a aplicação Next.js (RunRead)
        location / {
            proxy_pass http://127.0.0.1:3000; # Porta padrão do 'next start'
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header Host $http_host;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
    ```

3.  **Habilite a configuração e teste:**
    ```bash
    sudo ln -s /etc/nginx/sites-available/runread /etc/nginx/sites-enabled/
    sudo nginx -t # Deve retornar 'syntax is ok' e 'test is successful'
    sudo systemctl restart nginx
    ```

4.  **Configure o SSL com Certbot (Let's Encrypt):**
    Se você ainda não tem um certificado SSL:
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d seu_dominio.com -d www.seu_dominio.com
    ```
    O Certbot editará automaticamente seu arquivo NGINX para adicionar as configurações de SSL.

---

### 6. Considerações Finais e Manutenção

-   **Atualizando a Aplicação:** Para atualizar sua aplicação, acesse a pasta do projeto na VPS, puxe as novas alterações com `git pull`, reinstale as dependências (`npm install`), faça um novo build (`npm run build`) e reinicie o processo PM2 (`pm2 restart runread-app`).
-   **Backups do PocketBase:** O PocketBase armazena tudo no diretório `pb_data`. É crucial fazer backups regulares deste diretório.
-   **Segurança:** Mantenha sua VPS e todos os pacotes (incluindo PocketBase, Node.js, PM2) atualizados.

Agora você tem um ambiente de produção completo e escalável para a sua aplicação RunRead!
