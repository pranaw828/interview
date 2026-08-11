package com.example.aimockinterview.parser;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Service
public class DocumentParserService {

    public String extractText(MultipartFile file) {
        String filename = file.getOriginalFilename();
        if (filename == null) {
            throw new IllegalArgumentException("Invalid file name");
        }

        filename = filename.toLowerCase();

        try (InputStream inputStream = file.getInputStream()) {
            if (filename.endsWith(".pdf")) {
                return extractPdfText(inputStream);
            } else if (filename.endsWith(".docx")) {
                return extractDocxText(inputStream);
            } else if (filename.endsWith(".txt")) {
                return new String(file.getBytes(), StandardCharsets.UTF_8);
            } else {
                // Fallback for doc or other extensions
                String rawStr = new String(file.getBytes(), StandardCharsets.UTF_8);
                return cleanText(rawStr);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to extract text from file: " + file.getOriginalFilename() + ". " + e.getMessage(), e);
        }
    }

    private String extractPdfText(InputStream inputStream) throws Exception {
        try (PDDocument document = PDDocument.load(inputStream)) {
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }

    private String extractDocxText(InputStream inputStream) throws Exception {
        try (XWPFDocument document = new XWPFDocument(inputStream);
             XWPFWordExtractor extractor = new XWPFWordExtractor(document)) {
            return extractor.getText();
        }
    }

    private String cleanText(String input) {
        return input.replaceAll("[^\\x00-\\x7F]", " ").replaceAll("\\s+", " ").trim();
    }
}
