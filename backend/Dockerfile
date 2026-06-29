# Build stage
FROM maven:3.9.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY --from=builder /app/target/project-finder-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 6767
ENTRYPOINT ["java", "-jar", "app.jar"]