package com.example.aimockinterview.service;

import com.example.aimockinterview.ai.AIService;
import com.example.aimockinterview.dto.ai.ResumeAnalysisResponse;
import com.example.aimockinterview.entity.*;
import com.example.aimockinterview.parser.DocumentParserService;
import com.example.aimockinterview.repository.ResumeRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@Service
public class ResumeService {

    private final DocumentParserService documentParserService;
    private final AIService aiService;
    private final ResumeRepository resumeRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public ResumeService(DocumentParserService documentParserService, AIService aiService, ResumeRepository resumeRepository) {
        this.documentParserService = documentParserService;
        this.aiService = aiService;
        this.resumeRepository = resumeRepository;
    }

    @Transactional
    public Resume uploadAndAnalyzeResume(User user, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Uploaded resume file cannot be empty");
        }

        String rawText = documentParserService.extractText(file);
        ResumeAnalysisResponse analysis = aiService.analyzeResume(rawText);

        Resume resume = new Resume();
        resume.setUser(user);
        resume.setFileName(file.getOriginalFilename());
        resume.setFileType(file.getContentType());
        resume.setRawContent(rawText);
        resume.setScore(analysis.getScore());

        try {
            resume.setParsedJson(objectMapper.writeValueAsString(analysis));
            resume.setStrengths(objectMapper.writeValueAsString(analysis.getStrengths()));
            resume.setWeaknesses(objectMapper.writeValueAsString(analysis.getWeaknesses()));
            resume.setMissingInfo(objectMapper.writeValueAsString(analysis.getMissingInformation()));
        } catch (Exception e) {
            resume.setParsedJson("{}");
        }

        // Save child skills
        if (analysis.getTechnicalSkills() != null) {
            for (String skillName : analysis.getTechnicalSkills()) {
                resume.getSkills().add(new ResumeSkill(resume, skillName, "TECHNICAL"));
            }
        }
        if (analysis.getSoftSkills() != null) {
            for (String skillName : analysis.getSoftSkills()) {
                resume.getSkills().add(new ResumeSkill(resume, skillName, "SOFT_SKILL"));
            }
        }

        // Save child educations
        if (analysis.getEducation() != null) {
            for (ResumeAnalysisResponse.ParsedEducationDto eduDto : analysis.getEducation()) {
                resume.getEducations().add(new Education(resume, eduDto.degree, eduDto.institution, eduDto.fieldOfStudy, eduDto.duration, eduDto.grade));
            }
        }

        // Save child projects
        if (analysis.getProjects() != null) {
            for (ResumeAnalysisResponse.ParsedProjectDto projDto : analysis.getProjects()) {
                resume.getProjects().add(new Project(resume, projDto.title, projDto.description, projDto.technologies));
            }
        }

        // Save child experiences
        if (analysis.getExperience() != null) {
            for (ResumeAnalysisResponse.ParsedExperienceDto expDto : analysis.getExperience()) {
                resume.getExperiences().add(new Experience(resume, expDto.company, expDto.position, expDto.duration, expDto.description));
            }
        }

        // Save child certifications
        if (analysis.getCertifications() != null) {
            for (ResumeAnalysisResponse.ParsedCertificationDto certDto : analysis.getCertifications()) {
                resume.getCertifications().add(new Certification(resume, certDto.name, certDto.issuer, certDto.issueDate));
            }
        }

        return resumeRepository.save(resume);
    }

    public Optional<Resume> getLatestResume(User user) {
        return resumeRepository.findFirstByUserOrderByUploadedAtDesc(user);
    }

    public Optional<Resume> getResumeById(Long id) {
        return resumeRepository.findById(id);
    }
}
