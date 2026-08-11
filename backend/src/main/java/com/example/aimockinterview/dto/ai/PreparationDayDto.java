package com.example.aimockinterview.dto.ai;

import java.util.List;

public class PreparationDayDto {
    private Integer dayNumber;
    private String topic;
    private String focusArea;
    private List<String> actionItems;

    public PreparationDayDto() {}

    public PreparationDayDto(Integer dayNumber, String topic, String focusArea, List<String> actionItems) {
        this.dayNumber = dayNumber;
        this.topic = topic;
        this.focusArea = focusArea;
        this.actionItems = actionItems;
    }

    public Integer getDayNumber() { return dayNumber; }
    public void setDayNumber(Integer dayNumber) { this.dayNumber = dayNumber; }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }

    public String getFocusArea() { return focusArea; }
    public void setFocusArea(String focusArea) { this.focusArea = focusArea; }

    public List<String> getActionItems() { return actionItems; }
    public void setActionItems(List<String> actionItems) { this.actionItems = actionItems; }
}
