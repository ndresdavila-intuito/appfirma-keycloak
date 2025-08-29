FROM quay.io/keycloak/keycloak:26.3.2

ENV KEYCLOAK_PATH /opt/keycloak
ENV KEYCLOAK_BIN $KEYCLOAK_PATH/bin
ENV KEYCLOAK_THEMES $KEYCLOAK_PATH/themes

LABEL version="1.0"
LABEL description="Imagen personalizada de Keycloak v26.3.2 para intuito"

WORKDIR $KEYCLOAK_PATH

COPY themes $KEYCLOAK_THEMES

RUN $KEYCLOAK_BIN/kc.sh build --features=declarative-ui

ENTRYPOINT ["/opt/keycloak/bin/kc.sh"]
