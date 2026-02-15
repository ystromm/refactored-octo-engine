####
# Multi-stage Dockerfile for quarkus_api (JVM mode).
# Builds the application inside the image; no need to run mvn package first.
#
# Build (context must be repository root):
#   docker build -f quarkus_api/src/main/docker/Dockerfile.multistage -t quarkus_api .
#
# Run:
#   docker run -i --rm -p 8080:8080 quarkus_api
####

# Stage 1: build (Maven 3.9 + Eclipse Temurin 25, Ubuntu Noble)
FROM maven:3.9-eclipse-temurin-25 AS builder

WORKDIR /build

# Copy POM and download dependencies (cached unless pom.xml changes)
COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY README.md .

# Copy source and build the application
COPY src ./src
RUN mvn package -DskipTests -B

# Stage 2: runtime
FROM registry.access.redhat.com/ubi9/openjdk-25-runtime:1.24

ENV LANGUAGE='en_US:en'

# Copy Quarkus application from builder
COPY --from=builder --chown=185 /build/target/quarkus-app/lib/ /deployments/lib/
COPY --from=builder --chown=185 /build/target/quarkus-app/*.jar /deployments/
COPY --from=builder --chown=185 /build/target/quarkus-app/app/ /deployments/app/
COPY --from=builder --chown=185 /build/target/quarkus-app/quarkus/ /deployments/quarkus/

EXPOSE 8080
USER 185
ENV JAVA_OPTS_APPEND="-Dquarkus.http.host=0.0.0.0 -Djava.util.logging.manager=org.jboss.logmanager.LogManager"
ENV JAVA_APP_JAR="/deployments/quarkus-run.jar"

ENTRYPOINT [ "/opt/jboss/container/java/run/run-java.sh" ]
