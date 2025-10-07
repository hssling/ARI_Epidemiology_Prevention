// Google Apps Script for creating ARI Quiz Form
// This script creates a Google Form with all ARI MCQs from the MCQ bank
// Instructions: Copy this script to Google Apps Script editor and run createARIQuiz()

function createARIQuiz() {
  // Create new Google Form
  var form = FormApp.create('ARI Epidemiology and Control Measures - Competency Assessment')
    .setDescription('CBME Module Assessment: Epidemiology and Control Measures of Acute Respiratory Infections')
    .setConfirmationMessage('Thank you for completing the ARI assessment. Your responses have been recorded.');

  // Set quiz settings
  form.setIsQuiz(true);
  form.setProgressBar(true);

  // Add ARI MCQ questions - Sessions 1, 2, and 3

  // SESSION 1 QUESTIONS
  addMultipleChoiceQuestion(form, 'According to WHO definition, which of the following is NOT a characteristic of Acute Respiratory Infections?', ['Sudden onset of symptoms', 'Presence of respiratory symptoms (cough, sore throat)', 'Duration more than 21 days', 'May or may not be associated with fever'], 2, 'WHO defines ARI as acute infections with duration ≤14 days, typically 7-10 days.');

  addMultipleChoiceQuestion(form, 'Which anatomical classification includes common cold, pharyngitis, and sinusitis?', ['Upper Respiratory Tract Infections (URTI)', 'Lower Respiratory Tract Infections (LRTI)', 'Very Severe Pneumonia', 'Bronchiolitis'], 0, 'Common cold (rhinitis), pharyngitis, and sinusitis are all URTI.');

  addMultipleChoiceQuestion(form, 'Which pathogen is the most common cause of ARI worldwide?', ['Streptococcus pneumoniae', 'Rhinoviruses', 'Haemophilus influenzae', 'Mycoplasma pneumoniae'], 1, 'Rhinoviruses cause 30-50% of all ARI cases and are the most common respiratory pathogens.');

  addMultipleChoiceQuestion(form, 'According to WHO, how many episodes of ARI occur annually worldwide?', ['500 million - 1 billion', '1.5-3 billion', '3.5-5 billion', '7-9 billion'], 2, 'WHO estimates 3.5-5 billion ARI episodes annually worldwide.');

  addMultipleChoiceQuestion(form, 'Which season shows the highest peak of ARI in India?', ['Summer (March-May)', 'Monsoon (June-September)', 'Autumn (October-November)', 'Spring (February-March)'], 1, 'India shows peak ARI incidence during monsoon season (June-September).');

  addMultipleChoiceQuestion(form, 'Which of the following is the primary mode of transmission for most respiratory viruses?', ['Airborne transmission', 'Droplet transmission', 'Contact transmission', 'Fecal-oral transmission'], 1, 'Droplet transmission is the primary mode for influenza, RSV, rhinoviruses, and most respiratory pathogens.');

  addMultipleChoiceQuestion(form, 'Which age group has the highest incidence of ARI?', ['5-15 years (school age)', '15-25 years (young adults)', '<1 year (infants)', '65+ years (elderly)'], 2, 'Infants <1 year have the highest incidence (300-500 episodes per 1000 infants per year).');

  addMultipleChoiceQuestion(form, 'Which environmental factor increases ARI risk by 2-3 times?', ['Urban residence', 'Indoor air pollution from biomass fuel', 'High socioeconomic status', 'Air-conditioned environment'], 1, 'Biomass fuel use indoors increases ARI risk by 2-3 times due to particulate matter and toxic gases.');

  addMultipleChoiceQuestion(form, 'What is the case fatality rate of ARI in children under 5 years globally?', ['0.01-0.05%', '0.1-0.5%', '1-5 per 1000 episodes', '5-10%'], 2, 'CFR in children <5 years is 1-5 per 1000 ARI episodes.');

  addMultipleChoiceQuestion(form, 'Which surveillance system in India monitors respiratory outbreaks in real-time?', ['NFHS (National Family Health Survey)', 'IDSP (Integrated Disease Surveillance Programme)', 'HMIS (Health Management Information System)', 'DLHS (District Level Household Survey)'], 1, 'IDSP provides weekly reporting and real-time outbreak detection for respiratory infections.');

  // SESSION 2 QUESTIONS
  addMultipleChoiceQuestion(form, 'Which vaccine is recommended annually for high-risk groups against seasonal influenza?', ['Pneumococcal conjugate vaccine', 'Measles vaccine', 'Influenza vaccine', 'Diphtheria vaccine'], 2, 'Influenza vaccine is given annually due to antigenic drift of the virus.');

  addMultipleChoiceQuestion(form, 'According to WHO pneumonia treatment guidelines, what is the first-line oral antibiotic for children?', ['Erythromycin', 'Cotrimoxazole', 'Amoxicillin', 'Ciprofloxacin'], 2, 'Amoxicillin (40-45 mg/kg/dose twice daily) is the first-line oral antibiotic for pediatric pneumonia.');

  addMultipleChoiceQuestion(form, 'Which danger sign in a child with ARI requires immediate referral to hospital?', ['Running nose', 'Mild cough', 'Unable to drink or breastfeed', 'Low-grade fever'], 2, '"Unable to drink or breastfeed" is a critical danger sign indicating very severe pneumonia.');

  addMultipleChoiceQuestion(form, 'Which preventive measure reduces ARI risk by improving indoor air quality?', ['Increasing household crowding', 'Using air conditioning', 'Smoking indoors', 'Switching from biomass to LPG fuel'], 3, 'Switching to LPG reduces indoor air pollution and ARI risk by 2-3 times.');

  addMultipleChoiceQuestion(form, 'What is the WHO fast breathing threshold for children aged 2-11 months?', ['≥30 breaths per minute', '≥40 breaths per minute', '≥50 breaths per minute', '≥60 breaths per minute'], 2, 'Fast breathing is ≥50 breaths/minute for children 2-11 months with cough or difficult breathing.');

  addMultipleChoiceQuestion(form, 'Which CBME competency focuses on epidemiological principles and methods?', ['Patient Care (PC1.1)', 'Community Health Sciences (CHS1.2)', 'Professional Development (PD2.1)', 'Research (R1.1)'], 1, 'CHS1.2 specifically addresses epidemiological principles and methods.');

  addMultipleChoiceQuestion(form, 'Which antibiotic stewardship principle is violated by prescribing antibiotics for viral pharyngitis?', ['Complete the prescribed course', 'Use broad-spectrum antibiotics first', 'Antibiotics only for bacterial infections', 'Increase dosage for severe cases'], 2, 'Antibiotics should only be used for confirmed or suspected bacterial infections, not viral ARI.');

  addMultipleChoiceQuestion(form, 'Which vitamin supplementation reduces ARI incidence in children?', ['Vitamin B12', 'Vitamin C', 'Vitamin A', 'Vitamin D'], 2, 'Vitamin A supplementation at 6, 12, and 18 months reduces ARI incidence and severity.');

  addMultipleChoiceQuestion(form, 'What is the primary goal of syndromic surveillance in ARI control?', ['Identify specific pathogens', 'Monitor antibiotic resistance', 'Detect outbreaks early', 'Count total cases'], 2, 'Syndromic surveillance uses clinical symptoms to detect outbreaks before laboratory confirmation.');

  addMultipleChoiceQuestion(form, 'Which ARI vaccine is included in India\'s Universal Immunization Program?', ['Influenza vaccine', 'Pneumococcal conjugate vaccine (partial coverage)', 'Measles vaccine', 'Varicella vaccine'], 2, 'Measles vaccine is included in UIP; pneumococcal vaccine is being introduced in select states.');

  // SESSION 3 QUESTIONS
  addMultipleChoiceQuestion(form, 'Which is the most common cause of bronchiolitis in infants less than 2 years?', ['Rhinoviruses', 'Respiratory Syncytial Virus (RSV)', 'Influenza A', 'Streptococcus pneumoniae'], 1, 'RSV is the most common cause of bronchiolitis in infants <2 years.');

  addMultipleChoiceQuestion(form, 'What is the WHO fast breathing threshold for infants less than 2 months?', ['≥30 breaths per minute', '≥40 breaths per minute', '≥50 breaths per minute', '≥60 breaths per minute'], 3, 'For infants <2 months, fast breathing is ≥60 breaths/minute.');

  addMultipleChoiceQuestion(form, 'Which clinical feature differentiates croup from bronchiolitis?', ['Cough and wheezing', 'Barking cough and stridor', 'Fever and chest indrawing', 'Rhinorrhea and poor feeding'], 1, 'Croup (laryngotracheobronchitis) presents with barking cough and inspiratory stridor, unlike bronchiolitis.');

  addMultipleChoiceQuestion(form, 'Which CBME competency focuses on child health programs?', ['Patient Care (PC1.1)', 'Community Health Sciences (CHS3.1)', 'Pediatrics (PED1.1)', 'Research (R1.1)'], 2, 'PED1.1 addresses age-specific assessment of respiratory infections in children.');

  addMultipleChoiceQuestion(form, 'What is the primary management approach for RSV bronchiolitis?', ['Oral antibiotics', 'Supportive care and oxygen', 'Intravenous fluids only', 'Nebulized steroids'], 1, 'RSV bronchiolitis is primarily managed with supportive care, oxygen supplementation, and minimal handling.');

  addMultipleChoiceQuestion(form, 'Which micronutrient deficiency increases severe ARI risk in children?', ['Iron deficiency', 'Zinc deficiency', 'Calcium deficiency', 'Magnesium deficiency'], 1, 'Zinc deficiency impairs immune function and increases ARI severity and duration.');

  addMultipleChoiceQuestion(form, 'Which immunization prevents epiglottitis in children?', ['BCG', 'DTP', 'Hib vaccine', 'MMR'], 2, 'Haemophilus influenzae type b (Hib) vaccine prevents Hib-related epiglottitis and pneumonia.');

  addMultipleChoiceQuestion(form, 'What percentage of ARI cases in children are caused by viruses?', ['30-50%', '50-70%', '70-80%', '90-95%'], 2, '70-80% of pediatric ARI cases are viral etiology.');

  addMultipleChoiceQuestion(form, 'Which ARI syndrome is characterized by chest indrawing and fast breathing?', ['Common cold', 'Pharyngitis', 'Severe pneumonia', 'Acute bronchitis'], 2, 'Severe pneumonia presents with fast breathing and chest indrawing in children.');

  addMultipleChoiceQuestion(form, 'Which teaching method promotes integrated learning in CBME?', ['Didactic lectures only', 'Case-based learning with community perspective', 'Multiple choice questions only', 'Text memorization'], 1, 'CBL integrates clinical medicine with public health perspectives for holistic understanding.');

  // Add student information section
  addStudentInfoSection(form);

  // Calculate total possible score
  Logger.log('ARI Quiz Form created successfully!');
  Logger.log('Form URL: ' + form.getPublishedUrl());
  Logger.log('Edit URL: ' + form.getEditUrl());

  return form;
}

// Helper function to add multiple choice questions
function addMultipleChoiceQuestion(form, questionText, choices, correctIndex, explanation) {
  var item = form.addMultipleChoiceItem()
    .setTitle(questionText)
    .setChoices(choices.map(function(choice, index) {
      return item.createChoice(choice, index === correctIndex);
    }))
    .setPoints(1);

  // Set feedback for correct answer
  if (explanation) {
    item.setFeedbackForCorrect(FormApp.createFeedback().setText('Correct! ' + explanation));
    // Set feedback for incorrect answer
    var totalChoices = choices.length;
    var incorrectChoices = [];
    for (var i = 0; i < totalChoices; i++) {
      if (i !== correctIndex) {
        incorrectChoices.push('The correct answer is: ' + choices[correctIndex] + '. ' + explanation);
      }
    }
    // Only set feedback for one incorrect choice as Google Forms limitation
    item.setFeedbackForIncorrect(FormApp.createFeedback().setText(incorrectChoices[0]));
  }

  return item;
}

// Helper function to add student information section
function addStudentInfoSection(form) {
  // Add section break
  form.addPageBreakItem()
    .setTitle('Student Information');

  // Add student details
  form.addTextItem()
    .setTitle('Full Name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('MBBS Batch/Semester')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Roll Number/Student ID')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Have you completed the ARI teaching sessions?')
    .setChoices([
      'Yes, all sessions',
      'Yes, most sessions',
      'Yes, some sessions',
      'No, I have not attended the sessions'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Brief reflection: What did you learn about ARI prevention and control in this module?')
    .setRequired(false);
}

// Function to export quiz results
function exportQuizResults() {
  var form = FormApp.getActiveForm();
  if (!form) {
    Logger.log('No active form found. Run createARIQuiz() first.');
    return;
  }

  // This would export results to Google Sheets
  Logger.log('To export results:');
  Logger.log('1. Go to Form > Responses');
  Logger.log('2. Click on the Google Sheets icon');
  Logger.log('3. Select "Create a new spreadsheet"');
  Logger.log('4. Analyze responses using spreadsheet functions');
}

// Function to analyze quiz performance
function analyzeQuizPerformance() {
  // This function would analyze the quiz results
  Logger.log('Quiz Analysis Functions:');
  Logger.log('- Average score by session');
  Logger.log('- Most commonly missed questions');
  Logger.log('- Competency-wise performance');
  Logger.log('- Correlation with attendance');
}

/*
USAGE INSTRUCTIONS:

1. Open Google Apps Script: https://script.google.com
2. Create a new project
3. Copy and paste this entire code
4. Save the project with name "ARI_Quiz_Generator"
5. Run the function createARIQuiz()
6. The script will create a Google Form with 30 MCQs
7. Share the form URL with students

ADDITIONAL SCRIPTS TO RUN:

1. createARIQuiz() - Creates the main quiz form
2. exportQuizResults() - Instructions for exporting responses
3. analyzeQuizPerformance() - Performance analysis guidance

REQUIREMENTS:
- Google Apps Script environment
- Google Forms API access (automatically enabled)
- Gmail account for creating forms

Note: This script is designed for educational assessment in medical education (CBME curriculum).
*/
