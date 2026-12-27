# Nexora AI

### Your Personal Productivity & Planning Companion

Nexora AI is an AI-assisted productivity platform designed to help people organize their responsibilities, plan realistic days, build consistent routines, and understand how they use their time.

Users stay in control of their plans: they create their own schedules, while the AI assistant analyzes those schedules and recommends improvements. **No schedule is changed without the user's approval.**

> **Project status:** In development  
> **Development plan:** 10 weeks  
> **Project type:** Individual, full-stack application

## Problem Statement

Managing tasks, deadlines, personal commitments, breaks, and long-term routines across different tools can make daily planning difficult. People may create schedules that are overloaded, forget priorities, struggle to maintain focus, or find it hard to measure their progress.

Nexora AI aims to bring these productivity activities together in one application and provide practical, explainable AI recommendations that help users make better use of their time.

## Project Objectives

- Provide one place to create, organize, prioritize, and track tasks.
- Allow users to build and manage their own daily and weekly schedules.
- Identify scheduling conflicts and unrealistic workloads.
- Use AI to suggest improvements while keeping the user in control.
- Support focused work sessions and recurring habits.
- Present understandable productivity statistics and progress insights.

## Core Features

The following modules define the planned product scope. Features are being developed incrementally; their inclusion here does not imply that every module is already implemented.

### 1. Smart Task Management

- Create, edit, and delete tasks.
- Set task priority: High, Medium, or Low.
- Add categories, descriptions, deadlines, and estimated durations.
- Track status: Pending, In Progress, or Completed.
- View upcoming and overdue tasks.

### 2. Personal Daily Planner

- Create daily and weekly plans.
- Assign tasks to specific time slots.
- Add breaks and personal activities.
- View schedules in a calendar-style interface.
- Reschedule activities and review the day's plan.

### 3. AI Schedule Optimizer

- Analyze task priorities, deadlines, estimated durations, and available time.
- Detect overlapping activities and overloaded schedules.
- Highlight missing breaks and potentially unrealistic time allocations.
- Generate suggested schedule improvements with explanations.
- Allow users to approve or reject suggestions individually.

**User-control principle:** The AI recommends; the user decides. The original schedule must remain unchanged until the user approves a proposal.

### 4. Focus Mode

- Use a Pomodoro-style focus timer.
- Configure focus and break durations.
- Optionally link a focus session to a task.
- Record completed focus sessions and review focus time.

### 5. Habit & Routine Tracker

- Create daily or weekly habits.
- Mark habits as completed.
- Track completion history and streaks.
- Review consistency over time.

### 6. Productivity Analytics

- View completed, pending, and overdue tasks.
- Track daily and weekly task completion.
- Review focus time and habit consistency.
- Understand time distribution across task categories.
- Compare planned time with actual tracked activity where data is available.

---

## How AI Optimization Works

The optimizer is designed as an assisted decision workflow:

1. The user creates tasks and builds a schedule.
2. The user requests an analysis of the schedule.
3. The backend gathers relevant tasks, time slots, deadlines, and preferences.
4. The Gemini API helps interpret the planning context and generate recommendations.
5. Backend validation checks proposed time ranges and scheduling constraints.
6. Nexora AI presents the proposed changes and explains why they may help.
7. The user approves or rejects the proposal.
8. Only approved changes are applied to the schedule.

The backend is responsible for time calculations and constraint validation. AI-generated output is treated as a proposal, not as automatically valid scheduling data.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP/API client | Axios |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Data validation | Pydantic |
| Authentication | JWT-based authentication and hashed passwords |
| AI integration | Google Gemini API |
| Charts | Recharts |
| Calendar | FullCalendar |
| Planned deployment | Vercel (frontend), Render (backend) |

---

A license has not yet been selected. Until a license is added to this repository, all rights are reserved by the project owner.
