package com.lumierestudio;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class Application {
    private static final int PORT = 8081;

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.createContext("/api/projects", exchange -> writeJson(exchange, projectsJson()));
        server.createContext("/api/services", exchange -> writeJson(exchange, servicesJson()));
        server.createContext("/api/contact", Application::handleContact);
        server.createContext("/api/health", exchange -> writeJson(exchange, "{\"status\":\"ready\"}"));
        server.setExecutor(null);
        server.start();
        System.out.println("Lumiere Noire API running on http://localhost:" + PORT + "/api");
    }

    private static void handleContact(HttpExchange exchange) throws IOException {
        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.getResponseHeaders().add("Allow", "POST");
            exchange.sendResponseHeaders(405, -1);
            return;
        }

        byte[] payload = exchange.getRequestBody().readAllBytes();
        String body = new String(payload, StandardCharsets.UTF_8);
        System.out.println("Nouvelle demande de contact: " + body);

        writeJson(exchange, "{\"message\":\"Votre demande a bien ete recue. Le studio vous recontacte sous 24h.\"}");
    }

    private static void writeJson(HttpExchange exchange, String json) throws IOException {
        byte[] response = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().add("Content-Type", "application/json; charset=utf-8");
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "http://localhost:4200");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET,POST,OPTIONS");

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            return;
        }

        exchange.sendResponseHeaders(200, response.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(response);
        }
    }

    private static String projectsJson() {
        return """
            [
              {
                "title": "Essais bijoux",
                "category": "Detail produit",
                "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1100&q=76",
                "description": "Bijoux poses en gros plan, faciles a retrouver avec une recherche simple type \\"jewelry photo\\"."
              },
              {
                "title": "Test fragrance",
                "category": "Produit",
                "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=76",
                "description": "Flacon de parfum minimal, parfait pour montrer une integration d image produit."
              },
              {
                "title": "Coulisses lookbook",
                "category": "Backstage",
                "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=76",
                "description": "Image mode tres classique, proche de ce qu on trouve vite en cherchant \\"fashion studio\\"."
              }
            ]
            """;
    }

    private static String servicesJson() {
        return """
            [
              "Direction artistique",
              "Photographie mode et beaute",
              "Packshot luxe",
              "Retouche haut de gamme",
              "Production studio",
              "Contenu social premium"
            ]
            """;
    }
}
