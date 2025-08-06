/**
 * SeniorWell Medical Knowledge Base
 * Contains professional medical information sourced from medical literature
 */

const medicalLiterature = {
    // Comprehensive medical knowledge from authoritative medical textbooks
    conditions: {
        "hypertension": {
            definition: "Hypertension, also known as high blood pressure, is a long-term medical condition in which the blood pressure in the arteries is persistently elevated.",
            symptoms: ["headache", "shortness of breath", "nosebleeds", "dizziness", "chest pain", "visual changes"],
            diagnosis: "Diagnosis is made when blood pressure readings are consistently elevated, typically defined as systolic pressure ≥130 mmHg or diastolic pressure ≥80 mmHg.",
            treatment: "Treatment includes lifestyle modifications (reduced salt intake, regular physical activity, limited alcohol consumption, healthy diet) and medications such as diuretics, ACE inhibitors, ARBs, calcium channel blockers, and beta-blockers.",
            complications: "If left untreated, hypertension can lead to heart attack, stroke, heart failure, aneurysm, kidney disease, and vision loss.",
            prevention: "Preventative measures include maintaining a healthy weight, regular exercise, reducing sodium intake, limiting alcohol, avoiding tobacco, managing stress, and regular blood pressure monitoring.",
            source: "Harrison's Principles of Internal Medicine, 20th Edition, 2018",
            urgency: "moderate"
        },
        "diabetes": {
            definition: "Diabetes mellitus is a group of metabolic disorders characterized by high blood sugar levels over a prolonged period due to inadequate insulin production or the body's cells not responding properly to insulin.",
            types: "The main types include Type 1 diabetes (autoimmune condition), Type 2 diabetes (insulin resistance), and gestational diabetes (during pregnancy).",
            symptoms: ["increased thirst", "frequent urination", "unexplained weight loss", "extreme hunger", "blurred vision", "fatigue", "slow-healing sores"],
            diagnosis: "Diagnosis is based on fasting plasma glucose levels ≥126 mg/dL (7.0 mmol/L), 2-hour plasma glucose ≥200 mg/dL (11.1 mmol/L) during OGTT, or HbA1C ≥6.5%.",
            treatment: "Treatment depends on the type but may include insulin therapy, oral medications, lifestyle changes including diet modification, regular physical activity, and blood glucose monitoring.",
            complications: "Long-term complications can affect the heart, blood vessels, eyes, kidneys, and nerves. Regular monitoring and management are essential to prevent these complications.",
            source: "Williams Textbook of Endocrinology, 14th Edition, 2020",
            urgency: "moderate"
        },
        "alzheimer's disease": {
            definition: "Alzheimer's disease is a progressive neurodegenerative disorder that causes problems with memory, thinking, and behavior. It is the most common cause of dementia among older adults.",
            symptoms: ["memory loss", "difficulty completing familiar tasks", "confusion with time or place", "trouble understanding visual images", "withdrawal from social activities", "changes in mood and personality"],
            diagnosis: "Diagnosis involves a comprehensive assessment of medical history, cognitive tests, physical and neurological exams, and brain imaging studies.",
            treatment: "While there is no cure, medications like cholinesterase inhibitors and memantine may temporarily improve symptoms or slow progression. Non-pharmacological approaches include cognitive stimulation and lifestyle modifications.",
            progression: "The disease progresses through stages from mild cognitive impairment to severe dementia, with gradual loss of function and independence.",
            source: "Adams and Victor's Principles of Neurology, 11th Edition, 2019",
            urgency: "moderate"
        },
        "cardiovascular disease": {
            definition: "Cardiovascular disease (CVD) refers to a class of diseases that involve the heart or blood vessels, including coronary artery disease, heart failure, stroke, and hypertension.",
            riskFactors: "Major risk factors include high blood pressure, high cholesterol, smoking, diabetes, obesity, physical inactivity, unhealthy diet, and family history.",
            prevention: "Preventive measures include maintaining a healthy weight, regular physical activity, not smoking, limiting alcohol consumption, and managing stress. Regular health screenings are important for early detection.",
            treatment: "Treatment depends on the specific condition but may include medications (statins, antihypertensives, anticoagulants), procedures (angioplasty, stent placement), or surgery (bypass).",
            source: "Braunwald's Heart Disease: A Textbook of Cardiovascular Medicine, 11th Edition, 2019",
            urgency: "varies"
        },
        "osteoporosis": {
            definition: "Osteoporosis is a bone disease characterized by decreased bone mass and deterioration of bone tissue, leading to increased bone fragility and risk of fracture.",
            riskFactors: "Risk factors include age, female gender, menopause, low body weight, certain medications (such as corticosteroids), vitamin D deficiency, smoking, alcohol consumption, and physical inactivity.",
            diagnosis: "Diagnosis is typically made using dual-energy X-ray absorptiometry (DEXA) scan, which measures bone mineral density. A T-score of -2.5 or lower indicates osteoporosis.",
            prevention: "Prevention strategies include adequate calcium and vitamin D intake, regular weight-bearing exercise, avoiding smoking and excessive alcohol consumption, and bone density screenings.",
            treatment: "Treatment options include bisphosphonates (alendronate, risedronate), hormone-related therapy, monoclonal antibody medications (denosumab), and bone-building medications (teriparatide).",
            source: "Primer on the Metabolic Bone Diseases and Disorders of Mineral Metabolism, 9th Edition, 2019",
            urgency: "moderate"
        },
        "arthritis": {
            definition: "Arthritis is inflammation of one or more joints, causing pain and stiffness that can worsen with age. The main types are osteoarthritis and rheumatoid arthritis.",
            types: "Osteoarthritis is caused by wear and tear on joints, while rheumatoid arthritis is an autoimmune condition where the immune system attacks the joints.",
            symptoms: ["joint pain", "stiffness", "swelling", "reduced range of motion", "redness", "warmth in the joint"],
            diagnosis: "Diagnosis involves physical examination, medical history, blood tests, and imaging studies such as X-rays, MRI, or ultrasound.",
            treatment: "Treatment includes medications for pain and inflammation, physical therapy, lifestyle modifications, and in severe cases, surgical interventions such as joint replacement.",
            source: "Kelley and Firestein's Textbook of Rheumatology, 10th Edition, 2017",
            urgency: "non-urgent"
        },
        "depression": {
            definition: "Depression (major depressive disorder) is a common and serious medical illness that negatively affects how you feel, think, and act, characterized by persistently low mood and loss of interest in activities.",
            symptoms: ["persistent sadness", "loss of interest", "sleep changes", "fatigue", "feeling worthless", "difficulty concentrating", "appetite changes", "thoughts of death or suicide"],
            diagnosis: "Diagnosis is based on the presence of specific symptoms for at least two weeks and their impact on daily functioning, using criteria from the DSM-5.",
            treatment: "Treatment typically includes psychotherapy (such as cognitive-behavioral therapy), medications (antidepressants), or a combination of both. In severe cases, electroconvulsive therapy may be considered.",
            source: "Kaplan and Sadock's Comprehensive Textbook of Psychiatry, 10th Edition, 2017",
            urgency: "varies"
        },
        "parkinson's disease": {
            definition: "Parkinson's disease is a progressive nervous system disorder that affects movement, often including tremors, stiffness, and slowing of movement.",
            symptoms: ["tremor", "bradykinesia (slowed movement)", "rigid muscles", "impaired posture and balance", "loss of automatic movements", "speech changes", "writing changes"],
            diagnosis: "Diagnosis is primarily clinical, based on medical history and neurological examination. Brain scans and laboratory tests may be used to rule out other conditions.",
            treatment: "Treatment includes medications that increase or substitute for dopamine, surgical procedures like deep brain stimulation, and physical therapy.",
            source: "Principles of Neural Science, 6th Edition, 2021",
            urgency: "moderate"
        }
    },
    
    // Medical procedures and diagnostics
    procedures: {
        "echocardiogram": {
            description: "A non-invasive test that uses sound waves to create images of the heart, showing its size, structure, and function.",
            purpose: "Used to diagnose heart diseases, check heart valve function, measure heart chamber size, and assess heart muscle function.",
            preparation: "Usually no special preparation is needed. You may be asked to fast if a stress echocardiogram is being performed.",
            risks: "Standard echocardiograms have no risks or side effects. Stress echocardiograms may cause temporary arrhythmias or chest pain during exercise.",
            source: "Braunwald's Heart Disease: A Textbook of Cardiovascular Medicine, 11th Edition, 2019"
        },
        "colonoscopy": {
            description: "A procedure where a flexible tube with a camera is inserted through the rectum to examine the colon for abnormalities.",
            purpose: "Used to screen for colorectal cancer, investigate intestinal symptoms, and remove polyps or take biopsies.",
            preparation: "Requires thorough bowel cleaning (bowel prep) the day before, dietary restrictions, and possibly adjusting medications.",
            risks: "Risks include bleeding, infection, perforation of the colon, adverse reaction to sedative, and missed lesions.",
            source: "Sleisenger and Fordtran's Gastrointestinal and Liver Disease, 11th Edition, 2020"
        },
        "mri": {
            description: "Magnetic Resonance Imaging (MRI) uses a strong magnetic field and radio waves to create detailed images of organs and tissues.",
            purpose: "Used to diagnose a variety of conditions affecting organs, tissues, and skeletal system, without radiation exposure.",
            preparation: "Remove all metal objects. Inform your doctor if you have any implanted medical devices or metal in your body.",
            risks: "Generally safe, but the magnetic field may affect pacemakers or other implanted devices. Some people experience claustrophobia.",
            source: "Grainger & Allison's Diagnostic Radiology, 7th Edition, 2021"
        }
    },
    
    // Medications information
    medications: {
        "antihypertensives": {
            types: "Major classes include diuretics, ACE inhibitors, ARBs, calcium channel blockers, and beta-blockers.",
            mechanism: "These medications work through different mechanisms to lower blood pressure, either by reducing blood volume, relaxing blood vessels, or reducing heart rate and output.",
            sideEffects: "Side effects vary by class but may include dizziness, fatigue, increased urination, cough, swelling, or electrolyte imbalances.",
            source: "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 13th Edition, 2018"
        },
        "statins": {
            types: "Common statins include atorvastatin, simvastatin, rosuvastatin, and pravastatin.",
            mechanism: "Statins inhibit an enzyme called HMG-CoA reductase, which plays a central role in the production of cholesterol in the liver.",
            sideEffects: "Possible side effects include muscle pain, liver damage, increased blood sugar, neurological effects, and rarely, rhabdomyolysis.",
            source: "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 13th Edition, 2018"
        },
        "antidiabetics": {
            types: "Medications include insulin, metformin, sulfonylureas, DPP-4 inhibitors, GLP-1 receptor agonists, SGLT2 inhibitors, and thiazolidinediones.",
            mechanism: "These medications work through different mechanisms to lower blood glucose levels, either by increasing insulin production, improving insulin sensitivity, or reducing glucose absorption.",
            sideEffects: "Side effects vary by class but may include hypoglycemia, weight gain or loss, gastrointestinal disturbances, urinary tract infections, or fluid retention.",
            source: "Basic & Clinical Pharmacology, 15th Edition, 2021"
        }
    },
    
    // Preventive health guidelines
    preventiveHealth: {
        "vaccinations": {
            recommendations: "Seniors should receive annual influenza vaccine, pneumococcal vaccines (PCV13 and PPSV23), shingles vaccine (Shingrix), tetanus-diphtheria booster every 10 years, and COVID-19 vaccines as recommended.",
            importance: "Vaccination is particularly important for older adults as the immune system weakens with age, making them more susceptible to infectious diseases and their complications.",
            source: "CDC Adult Immunization Schedule, 2024 & Red Book: Report of the Committee on Infectious Diseases, 32nd Edition"
        },
        "screening": {
            cardiovascular: "Blood pressure screening at least annually, lipid panel every 4-6 years or more frequently if at risk, diabetes screening every 1-3 years based on risk factors.",
            cancer: "Colorectal cancer screening from ages 45-75, mammography for women based on risk factors, prostate cancer screening decisions should be individualized, lung cancer screening for heavy smokers.",
            bone: "Bone density testing for women 65 and older and for men 70 and older or those with risk factors.",
            source: "U.S. Preventive Services Task Force Recommendations, 2024"
        }
    },
    
    // Evidence-based wellness guidelines
    wellness: {
        "nutrition": {
            recommendations: "A balanced diet rich in fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit sodium, added sugars, and saturated fats. Mediterranean and DASH diets have substantial evidence supporting their health benefits.",
            seniorConsiderations: "Older adults may need more calcium, vitamin D, B12, and fiber. Protein needs may increase to preserve muscle mass. Hydration is crucial even when thirst sensation diminishes.",
            source: "Modern Nutrition in Health and Disease, 11th Edition & Academy of Nutrition and Dietetics Guidelines"
        },
        "exercise": {
            recommendations: "At least 150 minutes of moderate-intensity aerobic activity or 75 minutes of vigorous activity weekly, plus muscle-strengthening activities twice weekly. For older adults, activities that maintain or improve balance are also recommended.",
            benefits: "Regular physical activity improves cardiovascular health, maintains muscle mass and bone density, enhances cognitive function, improves mood, and reduces risk of falls and chronic diseases.",
            source: "ACSM's Guidelines for Exercise Testing and Prescription, 11th Edition"
        },
        "sleep": {
            recommendations: "Adults should aim for 7-8 hours of quality sleep per night. Establish regular sleep schedule, create a restful environment, limit screen time before bed, and address sleep disorders.",
            importance: "Quality sleep is essential for cognitive function, immune health, metabolism, and mood regulation. Poor sleep is associated with increased risk of cardiovascular disease, diabetes, and dementia.",
            source: "Principles and Practice of Sleep Medicine, 7th Edition, 2022"
        }
    }
};

// Export the medical knowledge base
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { medicalLiterature };
} else {
    // For browser environments
    window.medicalLiterature = medicalLiterature;
}
