FROM eclipse-temurin:21-jdk AS build

WORKDIR /app
COPY src ./src
RUN javac -d out src/main/java/com/lumierestudio/Application.java

FROM eclipse-temurin:21-jre

WORKDIR /app
COPY --from=build /app/out ./out

EXPOSE 8081
CMD ["java", "-cp", "out", "com.lumierestudio.Application"]

