FROM node:20.15.1-alpine as node
WORKDIR /app
COPY . .

RUN rm -f *lock*

# Install dependencies using Yarn
RUN yarn

# Build the Angular app
RUN npx ng build --configuration=development
# RUN yarn build --prod

FROM nginx:stable-alpine3.17
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=node /app/dist/audit-ti-frontend /usr/share/nginx/html
