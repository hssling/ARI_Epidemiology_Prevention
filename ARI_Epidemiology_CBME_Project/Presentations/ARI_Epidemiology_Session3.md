---
title: ARI in Pediatric Population - Integrated Teaching
subtitle: Session 3 - CBME Module for MBBS Students
author: Community Medicine & Pediatrics Integrated Teaching Program
theme: academic
transition: slide
---

## Learning Objectives {data-transition="zoom"}

### At the end of this session, you will be able to:

1. **Describe age-specific epidemiology** of ARI in children
2. **Differentiate clinical presentations** by age groups
3. **Identify pediatric risk factors** and complications
4. **Understand pediatric vaccination schedules**
5. **Apply IMNCI guidelines** for ARI management
6. **Integrate community and clinical perspectives** in pediatric ARI

---

## Pediatric ARI Epidemiology {data-transition="convex"}

### Age Distribution Pattern

| Age Group | Incidence Rate (/1000/year) | Key Pathogens | Mortality Risk |
|-----------|----------------------------|----------------|---------------|
| **<1 month** | 400-600 | RSV, Bacteria | Very High |
| **1-12 months** | 300-500 | RSV, Rhinovirus | High |
| **1-3 years** | 200-400 | RSV, Parainfluenza | Moderate |
| **3-5 years** | 150-300 | Influenza, Bacteria | Moderate |
| **5-15 years** | 100-250 | Influenza, Mycoplasma | Low |

### Global Pediatric Burden
```{chart}
type: pie
data:
  labels: ['Under-5 ARI Deaths', 'Adult ARI Deaths', 'Other Child Causes']
  datasets:
    - data: [18, 5, 77]
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
```

**ARI contributes 18% of under-5 global mortality**

---

## Clinical Syndromes by Age {data-transition="slide"}

### Neonatal Period (<28 days)
- **Symptoms**: Often non-specific, apnea, poor feeding
- **High Risk**: Rapid progression to sepsis/pneumonia
- **Key Features**: Grunting, cyanosis, lethargy
- **Management**: Immediate NICU referral, broad-spectrum antibiotics

### Infant Period (1-12 months)
- **Bronchiolitis**: RSV most common, wheezing, retractions
- **Pneumonia Signs**: Fast breathing, chest indrawing
- **Complications**: Apnea, hypoxia, feeding difficulties
- **Prophylaxis**: Palivizumab for high-risk infants

### Pre-school Age (1-5 years)
- **Viral Respiratory Infections**: Rhinovirus, adenovirus
- **Bacterial Complications**: Pneumonia, otitis media
- **Asthma Exacerbations**: Wheezing episodes
- **School Attendance Impact**: Frequent absences

---

## IMNCI Assessment Algorithm {data-transition="zoom"}

### WHO IMNCI Cough or Difficult Breathing

```mermaid
graph TD
    A[Cough or Difficult Breathing] --> B{Count Respiratory Rate<br/>Look for Chest Indrawing}

    B -->|Age <2 months| C{≥60 breaths/min?}
    B -->|Age 2-11 months| D{≥50 breaths/min?}
    B -->|Age 12-59 months| E{≥40 breaths/min?}

    C -->|Yes| F[FAST BREATHING<br/>Pneumonia]
    D -->|Yes| G[FAST BREATHING<br/>Pneumonia]
    E -->|Yes| H[FAST BREATHING<br/>Pneumonia]

    C -->|No| I[Check for Danger Signs<br/>Very Severe Disease?]
    D -->|No| J[Check for Danger Signs<br/>Very Severe Disease?]
    E -->|No| K[Check for Danger Signs<br/>Very Severe Disease?]
```

### IMNCI Classification
- **Very Severe Pneumonia**: Cyanosis, unable to drink
- **Severe Pneumonia**: Fast breathing + chest indrawing
- **Pneumonia**: Fast breathing alone
- **No Pneumonia**: No fast breathing, no indrawing

---

## IMNCI Treatment Guidelines {data-transition="fade"}

### Treatment by Classification

| Classification | Treatment | Referral Criteria |
|----------------|-----------|------------------|
| **Very Severe Pneumonia** | IM Ampicillin + Gentamicin | URGENT<br/>Hospital admission |
| **Severe Pneumonia** | Oral Amoxicillin<br/>Home care | If no improvement in 48 hours |
| **Pneumonia** | Oral Amoxicillin<br/>Home care + ORT | If danger signs develop |
| **No Pneumonia** | Symptomatic treatment<br/>Counselling | Return if worsens |

### Home Care Instructions
1. **Continue breastfeeding** - Essential for recovery
2. **Adequate fluids** - Oral rehydration solutions
3. **Warm environment** - Prevent hypothermia
4. **Paracetamol for fever** - 10-15 mg/kg every 4-6 hours
5. **Return immediately** if breathing worsens

### Antibiotic Dosing (Oral Amoxicillin)
- **<2 months**: 30 mg/kg/dose twice daily × 10 days
- **2-11 months**: 40 mg/kg/dose twice daily × 5 days
- **12+ months**: 40 mg/kg/dose twice daily × 5 days

---

## Common Pediatric Pathogens {data-transition="convex"}

### Viral Pathogens
```{chart}
type: bar
data:
  labels: ['RSV', 'Rhinovirus', 'Influenza', 'Parainfluenza', 'Adenovirus']
  datasets:
    - label: Common Pediatric Viruses
      data: [35, 25, 15, 10, 8]
      backgroundColor: '#FF6384'
    - label: Severe Cases (%)
      data: [45, 5, 25, 15, 10]
      backgroundColor: '#36A2EB'
```

### Bacterial Pathogens
- **Streptococcus pneumoniae**: Leading bacterial cause
- **Haemophilus influenzae type b**: Epiglottitis, pneumonia
- **Mycoplasma pneumoniae**: Atypical pneumonia in older children
- **Moraxella catarrhalis**: Otitis media, sinusitis

### Superinfection Risk
- **Viral infection** damages respiratory epithelium
- **Bacterial invasion** through damaged mucosa
- **Synergistic infections** worsen outcomes
- **Antibiotic overuse** drives resistance

---

## Vaccine-Preventable ARI {data-transition="slide"}

### Indian Universal Immunization Program

| Age | Vaccine | ARI Protection | Coverage Target |
|-----|---------|----------------|-----------------|
| **Birth** | BCG | 30% severe infections | ≥95% |
| **6 weeks** | Pentavalent (DTP+Hib+HepB) | Hib pneumonia | ≥90% |
| **9 months** | Measles | Measles pneumonia | ≥95% |
| **15-18 months** | MMR | Viral infections | ≥95% |
| **5 years** | DTP Booster | Pertussis | ≥85% |

### State-Specific Introductions
- **Pneumococcal Conjugate Vaccine** (PCV): Rajasthan, Haryana, Delhi
- **Influenza Vaccine**: High-risk groups through private market
- **Rotavirus Vaccine**: Prevents enteric infections with ARI overlap

### Vaccine Impact Evidence
```{chart}
type: line
data:
  labels: ['Pre-Vaccine Era', '1 Year Post', '2 Years Post', '3 Years Post']
  datasets:
    - label: Hib Pneumonia Cases
      data: [100, 75, 50, 30]
      borderColor: '#FF6384'
    - label: Measles Pneumonia Cases
      data: [100, 40, 10, 5]
      borderColor: '#36A2EB'
```

---

## Pediatric ARI Complications {data-transition="zoom"}

### Acute Complications
- **Respiratory Failure**: Requires ventilation
- **Sepsis**: Bacterial superinfection
- **Malnutrition**: Poor feeding, dehydration
- **Otitis Media**: Middle ear infections
- **Meningitis**: Bacterial invasion of meninges

### Long-term Consequences
- **Chronic Lung Disease**: Bronchopulmonary dysplasia
- **Asthma Development**: Post-viral wheezing
- **Neurodevelopmental Delay**: Severe episodes
- **Hearing Impairment**: Recurrent otitis media
- **Growth Failure**: Nutritional deficiencies

### Prevention of Complications
1. **Early Recognition**: IMNCI algorithm application
2. **Prompt Treatment**: Appropriate antibiotics
3. **Nutritional Support**: Micronutrient supplementation
4. **Vaccination**: Preventable complications
5. **Follow-up Care**: Monitor recovery, detect sequelae

---

## Integrated Management Approach {data-transition="fade"}

### Community Medicine Perspective
- **Epidemiological Surveillance**: Track incidence trends
- **Risk Factor Identification**: Household, environmental factors
- **Health Education**: Prevention strategies for caregivers
- **Community Programs**: ICDS, Anganwadi integration

### Pediatrics Perspective
- **Clinical Assessment**: Age-appropriate evaluation
- **Treatment Protocols**: WHO guidelines implementation
- **Follow-up Care**: Growth monitoring, complication detection
- **Family Support**: Parental education and counseling

### Integration Points
- **Primary Care**: IMNCI at health center level
- **Referral Systems**: Clear criteria and pathways
- **Training Programs**: Joint CME for healthcare workers
- **Research Collaboration**: Community-pediatrics studies

---

## Case Study: Severely Malnourished Child {data-transition="zoom"}

### Clinical Presentation
**Age**: 18 months
**Symptoms**: Cough, fast breathing, severe malnutrition (weight-for-age < -3 SD)
**PUC**: Known case of severe acute malnutrition
**Examination**: Chest indrawing, respiratory rate 65/min, oxygen saturation 90%, wasted appearance

### ARI Management in Malnutrition
1. **IMNCI Classification**: Very Severe Pneumonia + Severe Acute Malnutrition
2. **Immediate Actions**:
   - Oxygen supplementation
   - Intravenous antibiotics + Vitamin A
   - NG feeding for severe malnutrition
   - Careful fluid management
3. **Nutritional Rehabilitation**: F-75 then F-100 feeds
4. **Complication Monitoring**: Hypoglycemia, infection recurrence

### Learning Points
- **Malnutrition increases ARI severity** 2-3 times
- **Vitamin A supplementation** reduces mortality by 20-30%
- **Integrated IMNCI management** essential for existing conditions
- **Nutritional recovery** improves clinical outcomes

---

## Integrated Teaching Framework {data-transition="slide"}

### CBME Competencies Addressed

| Domain | Competency | Assessment Method |
|--------|------------|------------------|
| **Patient Care** | PC1.1: History taking<br/>PC2.1: Clinical procedures | OSCE stations |
| **CHS** | CHS3.2: Immunization<br/>CHS1.3: Surveillance | Field exercises |
| **Pediatrics** | PED1.1: Age-specific assessment<br/>PED3.1: ARI management | Case-based scenarios |
| **PD** | PD2.1: Evidence-based practice<br/>PD3.1: Communication | Role-playing |

### Teaching-Learning Methods
- **Case-Based Learning**: Pediatric ARI scenarios
- **Skill Demonstration**: IMNCI assessment techniques
- **Role Play**: Parent counseling and education
- **Field Visit**: Pediatric ward and immunization clinic

### Assessment Weightage
- **Formative Assessment**: 40% (continuous throughout)
- **Summative OSCE**: 30% (clinical skills)
- **Written Examination**: 20% (theory and MCQs)
- **Project/Presentation**: 10% (integrated approach)

---

## Key Prevention Strategies {data-transition="convex"}

### Primary Prevention
1. **Vaccination**: Complete immunization schedule
2. **Nutrition**: Exclusive breastfeeding, vitamin supplementation
3. **Environmental**: Clean cooking practices, no tobacco exposure
4. **Hygiene Education**: Hand washing, cough etiquette

### Secondary Prevention
1. **Early Detection**: IMNCI algorithm at all health contacts
2. **Proper Classification**: Avoid missed severe cases
3. **Appropriate Treatment**: Antibiotics per guidelines
4. **Referral Systems**: Clear criteria and effective transport

### Tertiary Prevention
1. **Complication Management**: Ventilatory support, nutritional rehabilitation
2. **Rehabilitation**: Physical therapy, developmental support
3. **Follow-up Care**: Growth monitoring, early stimulation
4. **Family Support**: Counseling and emotional support

---

## Summary {data-transition="fade"}

### Pediatric ARI Key Principles

1. **Age-specific assessment** critical for accurate diagnosis
2. **IMNCI algorithm** standardizes management globally
3. **Vaccination prevents** significant burden of ARI
4. **Malnutrition amplifies** severity and mortality
5. **Integrated approach** improves outcomes
6. **Early recognition** prevents complications

### For Clinical Practice
- Always count respiratory rate by age-appropriate thresholds
- Look for chest indrawing as danger sign
- Use IMNCI flowchart for systematic assessment
- Consider underlying malnutrition in every case
- Follow antibiotic guidelines strictly

### Community Perspective
- Focus on vaccination coverage improvement
- Address household air pollution
- Promote breastfeeding and nutrition
- Train community health workers in IMNCI
- Establish effective referral systems

---

## Assessment Questions {data-transition="zoom"}

### MCQ 1
**Question:** In IMNCI assessment, fast breathing in a 3-month-old child is defined as?
- A) ≥30 breaths per minute
- B) ≥40 breaths per minute
- C) ≥50 breaths per minute
- D) ≥60 breaths per minute

**Answer:** C) ≥50 breaths per minute

### MCQ 2
**Question:** Which vaccine in India's UIP protects against Hib pneumonia?
- A) BCG
- B) Pentavalent
- C) Measles
- D) MMR

**Answer:** B) Pentavalent

---

## Thank You! {data-transition="fade"}

### Questions and Discussion

**Please feel free to ask questions or discuss any aspect of today's integrated session**

**Key Integration Point:** Pediatric ARI management requires both clinical excellence and community health understanding.

**Next Session:** Diagnostic Approaches and Laboratory Investigations
+++++++ REPLACE</diff>
</replace_in_file>
