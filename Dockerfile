# Use an official OpenJDK runtime as a parent image
FROM openjdk:17-jdk-alpine

# Set the working directory in the container
WORKDIR /app

# Copy the built jar file from the host to the container
COPY target/D387_sample_code-0.0.2-SNAPSHOT.jar /app/d387-sample-code.jar

# Expose port 8080 to the outside world
EXPOSE 8080

# Run the jar file when the container launches
ENTRYPOINT ["java", "-jar", "d387-sample-code.jar"]
