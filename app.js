/**
 * Testamenta sagatavošanas palīgs
 * Main application logic
 *
 * i18n-ready structure: All user-facing strings are in the `i18n` object
 */

(function() {
    'use strict';

    // ========================================
    // i18n - Internationalization
    // All user-facing strings for easy translation
    // ========================================

    const i18n = {
        lv: {
            // General
            continue: 'Turpināt →',
            back: '← Atpakaļ',
            finish: 'Pabeigt',
            copyText: 'Kopēt tekstu',
            textCopied: 'Teksts nokopēts!',

            // Beneficiary
            beneficiaryLabel: 'Mantinieks',
            addBeneficiary: '+ Pievienot mantinieku',
            remove: 'Noņemt',

            // Bequest
            bequestLabel: 'Novēlējums',
            addBequest: '+ Pievienot novēlējumu',

            // Shares
            sharesTotal: 'Kopā',

            // Relations
            relations: {
                'laulātais/laulātā': 'Laulātais/laulātā',
                'dēls': 'Dēls',
                'meita': 'Meita',
                'mazdēls': 'Mazdēls',
                'mazmeita': 'Mazmeita',
                'brālis': 'Brālis',
                'māsa': 'Māsa',
                'māte': 'Māte',
                'tēvs': 'Tēvs',
                'draugs/draudzene': 'Draugs/draudzene',
                'cits': 'Cits'
            },

            // Risk analysis
            risks: {
                mandatoryShareTitle: 'Neatņemamās daļas risks',
                mandatoryShareDesc: 'Jūsu testamentā ir mantinieki, kam pēc likuma var pienākties neatņemamā daļa (bērni, laulātais). Ja testaments pārkāpj šīs tiesības, tas var tikt daļēji apstrīdēts tiesā.',

                noSpouseTitle: 'Laulātais nav iekļauts',
                noSpouseDesc: 'Ja jums ir laulātais, bet viņš/viņa nav norādīts mantinieku sarakstā, laulātajam joprojām var būt tiesības uz neatņemamo daļu.',

                noChildrenTitle: 'Bērni nav iekļauti',
                noChildrenDesc: 'Ja jums ir bērni, kas nav norādīti testamentā, viņiem pēc likuma ir tiesības uz neatņemamo daļu.',

                singleBeneficiaryTitle: 'Viens mantinieks',
                singleBeneficiaryDesc: 'Ja vienīgais mantinieks nomirst pirms jums vai atsakās no mantojuma, testaments var kļūt spēkā neesošs. Apsveriet rezerves mantinieka norādīšanu.',

                complexConditionsTitle: 'Sarežģīti nosacījumi',
                complexConditionsDesc: 'Testamentā ir iekļauti īpaši nosacījumi. Sarežģītu nosacījumu gadījumā ieteicams konsultēties ar juristu, lai pārliecinātos par to izpildāmību.',

                missingBeneficiaryIdTitle: 'Trūkst personas kods',
                missingBeneficiaryIdDesc: 'Dažiem mantiniekiem nav norādīts personas kods. Personas kods palīdz precīzi identificēt mantinieku un izvairīties no pārpratumiem.',

                handwrittenReminder: 'Atcerieties: šis teksts jāpārraksta pilnībā ar roku, lai testaments būtu spēkā.'
            },

            // Notary recommendations
            notary: {
                recommendHighTitle: 'Ieteikums: konsultējieties ar notāru',
                recommendHighDesc: 'Jūsu testamentā ir konstatēti potenciāli riski. Notārs var palīdzēt izvairīties no juridiskām problēmām un nodrošināt testamenta spēkā esamību.',
                recommendMediumTitle: 'Apsveriet notariālu testamentu',
                recommendMediumDesc: 'Lai gan jūsu situācija nav sarežģīta, notariāls testaments piedāvā papildu drošību un tiek glabāts Testamentu reģistrā.',
                recommendLowTitle: 'Privāts testaments var būt pietiekams',
                recommendLowDesc: 'Jūsu situācija izskatās vienkārša. Privāts rokraksta testaments var būt piemērots, tomēr notariāls testaments vienmēr ir drošāka izvēle.'
            },

            // Will text generation
            willText: {
                title: 'TESTAMENTS',
                opening: 'Es, {name}, personas kods {id}{address}, būdams pilnā saprāta un brīvas gribas, ar šo testamentu paužu savu pēdējo gribu.',
                addressPart: ', deklarētā dzīvesvieta: {address}',
                revocation: 'Ar šo atceļu visus savus iepriekš sastādītos testamentus un rīkojumus nāves gadījumam.',
                heirs: 'Par saviem mantiniekiem noteicu:',
                bequeath: 'Novēlu:',
                residual: 'Visu pārējo savu mantu, kas nav īpaši novēlēta:',
                residualEqual: 'novēlu sadalīt vienādās daļās starp visiem iepriekš minētajiem mantiniekiem.',
                residualTo: 'novēlu {name}{id}.',
                executor: 'Par testamenta izpildītāju noteicu {name}{id}.',
                executorDuties: 'Izpildītāja pienākumi: {duties}',
                conditions: 'Īpaši nosacījumi:',
                funeral: 'Bēru vēlmes (nav juridiski saistošas):',
                handwritten: 'Šis testaments ir uzrakstīts pilnībā ar manu roku.',
                dateLine: 'Datums: ____. gada ____. ______________',
                signatureLine: 'Paraksts: _______________________________',
                personalCode: ', personas kods {id}'
            },

            // Share formatting
            shares: {
                full: 'visu mantojumu (100%)',
                half: 'vienu pusi (50%)',
                third: 'vienu trešdaļu (33,33%)',
                twoThirds: 'divas trešdaļas (66,67%)',
                quarter: 'vienu ceturto daļu (25%)',
                threeQuarters: 'trīs ceturtās daļas (75%)',
                fifth: 'vienu piekto daļu (20%)'
            }
        }
    };

    // Current language
    const lang = 'lv';
    const t = i18n[lang];

    // ========================================
    // State Management
    // ========================================

    const state = {
        currentStep: 0,
        totalSteps: 6,
        disclaimerAccepted: false,
        testator: {
            name: '',
            id: '',
            address: ''
        },
        beneficiaries: [],
        distributionType: 'simple',
        shares: {},
        bequests: [],
        residualBeneficiary: '',
        executor: {
            enabled: false,
            name: '',
            id: '',
            duties: ''
        },
        funeralWishes: {
            enabled: false,
            text: ''
        },
        specialConditions: {
            enabled: false,
            text: ''
        },
        risks: []
    };

    // ========================================
    // DOM Elements
    // ========================================

    const elements = {
        progressSteps: document.querySelectorAll('.progress-step'),
        wizardSteps: document.querySelectorAll('.wizard-step'),
        btnPrev: document.getElementById('btn-prev'),
        btnNext: document.getElementById('btn-next'),
        disclaimerCheckbox: document.getElementById('accept-disclaimer'),
        beneficiariesList: document.getElementById('beneficiaries-list'),
        beneficiaryTemplate: document.getElementById('beneficiary-template'),
        addBeneficiaryBtn: document.getElementById('add-beneficiary'),
        distributionRadios: document.querySelectorAll('input[name="distribution-type"]'),
        simpleDistribution: document.getElementById('simple-distribution'),
        detailedDistribution: document.getElementById('detailed-distribution'),
        simpleSharesList: document.getElementById('simple-shares-list'),
        sharesTotalValue: document.getElementById('shares-total-value'),
        bequestsList: document.getElementById('bequests-list'),
        bequestTemplate: document.getElementById('bequest-template'),
        addBequestBtn: document.getElementById('add-bequest'),
        residualBeneficiary: document.getElementById('residual-beneficiary'),
        hasExecutor: document.getElementById('has-executor'),
        executorSection: document.getElementById('executor-section'),
        hasFuneralWishes: document.getElementById('has-funeral-wishes'),
        funeralSection: document.getElementById('funeral-section'),
        hasConditions: document.getElementById('has-conditions'),
        conditionsSection: document.getElementById('conditions-section'),
        generatedText: document.getElementById('generated-text'),
        copyTextBtn: document.getElementById('copy-text'),
        riskItems: document.getElementById('risk-items'),
        noRisks: document.getElementById('no-risks'),
        notaryRecommendation: document.getElementById('notary-recommendation')
    };

    // ========================================
    // Initialization
    // ========================================

    function init() {
        bindEvents();
        updateNavigation();
        addBeneficiary(); // Start with one beneficiary
    }

    function bindEvents() {
        // Navigation
        elements.btnPrev.addEventListener('click', goToPrevStep);
        elements.btnNext.addEventListener('click', goToNextStep);

        // Step 0: Disclaimer
        elements.disclaimerCheckbox.addEventListener('change', handleDisclaimerChange);

        // Step 1: Testator info
        document.getElementById('testator-name').addEventListener('input', handleTestatorInput);
        document.getElementById('testator-id').addEventListener('input', handleTestatorInput);
        document.getElementById('testator-address').addEventListener('input', handleTestatorInput);

        // Step 2: Beneficiaries
        elements.addBeneficiaryBtn.addEventListener('click', addBeneficiary);

        // Step 3: Distribution
        elements.distributionRadios.forEach(radio => {
            radio.addEventListener('change', handleDistributionTypeChange);
        });
        elements.addBequestBtn.addEventListener('click', addBequest);

        // Step 4: Additional provisions
        elements.hasExecutor.addEventListener('change', toggleExecutorSection);
        elements.hasFuneralWishes.addEventListener('change', toggleFuneralSection);
        elements.hasConditions.addEventListener('change', toggleConditionsSection);

        // Executor inputs
        document.getElementById('executor-name').addEventListener('input', handleExecutorInput);
        document.getElementById('executor-id').addEventListener('input', handleExecutorInput);
        document.getElementById('executor-duties').addEventListener('input', handleExecutorInput);

        // Funeral wishes
        document.getElementById('funeral-wishes').addEventListener('input', handleFuneralInput);

        // Special conditions
        document.getElementById('special-conditions').addEventListener('input', handleConditionsInput);

        // Result
        elements.copyTextBtn.addEventListener('click', copyGeneratedText);
    }

    // ========================================
    // Navigation
    // ========================================

    function goToPrevStep() {
        if (state.currentStep > 0) {
            state.currentStep--;
            updateWizard();
        }
    }

    function goToNextStep() {
        if (validateCurrentStep() && state.currentStep < state.totalSteps - 1) {
            state.currentStep++;
            updateWizard();

            // Special handling for certain steps
            if (state.currentStep === 3) {
                updateSharesList();
                updateBequestBeneficiarySelects();
                updateResidualBeneficiarySelect();
            }
            if (state.currentStep === 5) {
                analyzeRisks();
                generateWillText();
                renderRiskAnalysis();
                renderNotaryRecommendation();
            }
        }
    }

    function updateWizard() {
        // Update progress bar
        elements.progressSteps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index < state.currentStep) {
                step.classList.add('completed');
            } else if (index === state.currentStep) {
                step.classList.add('active');
            }
        });

        // Update wizard steps
        elements.wizardSteps.forEach((step, index) => {
            step.classList.remove('active');
            if (index === state.currentStep) {
                step.classList.add('active');
            }
        });

        updateNavigation();
    }

    function updateNavigation() {
        // Previous button
        elements.btnPrev.disabled = state.currentStep === 0;

        // Next button
        const isLastStep = state.currentStep === state.totalSteps - 1;
        elements.btnNext.textContent = isLastStep ? t.finish : t.continue;
        elements.btnNext.disabled = isLastStep || !validateCurrentStep();

        if (isLastStep) {
            elements.btnNext.style.display = 'none';
        } else {
            elements.btnNext.style.display = 'inline-flex';
        }
    }

    // ========================================
    // Validation
    // ========================================

    function validateCurrentStep() {
        switch (state.currentStep) {
            case 0:
                return state.disclaimerAccepted;
            case 1:
                return validateTestator();
            case 2:
                return validateBeneficiaries();
            case 3:
                return validateDistribution();
            case 4:
                return validateAdditionalProvisions();
            case 5:
                return true;
            default:
                return true;
        }
    }

    function validateTestator() {
        const name = document.getElementById('testator-name').value.trim();
        const id = document.getElementById('testator-id').value.trim();

        state.testator.name = name;
        state.testator.id = id;
        state.testator.address = document.getElementById('testator-address').value.trim();

        return name.length > 0 && validatePersonalCode(id);
    }

    function validateBeneficiaries() {
        collectBeneficiaries();
        return state.beneficiaries.length > 0 &&
               state.beneficiaries.every(b => b.name.trim().length > 0);
    }

    function validateDistribution() {
        collectDistribution();

        if (state.distributionType === 'simple') {
            const total = Object.values(state.shares).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
            return Math.abs(total - 100) < 0.01;
        } else {
            // For detailed distribution, at least check residual
            return state.bequests.length > 0 || state.residualBeneficiary !== '';
        }
    }

    function validateAdditionalProvisions() {
        collectAdditionalProvisions();
        return true; // All optional
    }

    function validatePersonalCode(code) {
        // Latvian personal code format: DDMMYY-NNNNN
        if (!code) return false;
        const cleaned = code.replace(/[^0-9]/g, '');
        return cleaned.length === 11;
    }

    // ========================================
    // Step 0: Disclaimer
    // ========================================

    function handleDisclaimerChange(e) {
        state.disclaimerAccepted = e.target.checked;
        updateNavigation();
    }

    // ========================================
    // Step 1: Testator
    // ========================================

    function handleTestatorInput() {
        validateTestator();
        updateNavigation();
    }

    // ========================================
    // Step 2: Beneficiaries
    // ========================================

    let beneficiaryCounter = 0;

    function addBeneficiary() {
        beneficiaryCounter++;
        const template = elements.beneficiaryTemplate.content.cloneNode(true);
        const card = template.querySelector('.beneficiary-card');

        card.dataset.index = beneficiaryCounter;
        card.querySelector('.beneficiary-number').textContent = `${t.beneficiaryLabel} #${elements.beneficiariesList.children.length + 1}`;

        // Add event listeners
        card.querySelector('.btn-remove').addEventListener('click', () => removeBeneficiary(card));
        card.querySelectorAll('input, select').forEach(input => {
            input.addEventListener('input', () => {
                collectBeneficiaries();
                updateNavigation();
            });
        });

        elements.beneficiariesList.appendChild(card);
        updateBeneficiaryNumbers();
        collectBeneficiaries();
        updateNavigation();
    }

    function removeBeneficiary(card) {
        if (elements.beneficiariesList.children.length > 1) {
            card.remove();
            updateBeneficiaryNumbers();
            collectBeneficiaries();
            updateNavigation();
        }
    }

    function updateBeneficiaryNumbers() {
        const cards = elements.beneficiariesList.querySelectorAll('.beneficiary-card');
        cards.forEach((card, index) => {
            card.querySelector('.beneficiary-number').textContent = `${t.beneficiaryLabel} #${index + 1}`;
        });
    }

    function collectBeneficiaries() {
        state.beneficiaries = [];
        const cards = elements.beneficiariesList.querySelectorAll('.beneficiary-card');

        cards.forEach((card, index) => {
            state.beneficiaries.push({
                index: index,
                name: card.querySelector('.beneficiary-name').value.trim(),
                id: card.querySelector('.beneficiary-id').value.trim(),
                relation: card.querySelector('.beneficiary-relation').value,
                notes: card.querySelector('.beneficiary-notes').value.trim()
            });
        });
    }

    // ========================================
    // Step 3: Distribution
    // ========================================

    function handleDistributionTypeChange(e) {
        state.distributionType = e.target.value;

        if (state.distributionType === 'simple') {
            elements.simpleDistribution.style.display = 'block';
            elements.detailedDistribution.style.display = 'none';
        } else {
            elements.simpleDistribution.style.display = 'none';
            elements.detailedDistribution.style.display = 'block';
        }

        updateNavigation();
    }

    function updateSharesList() {
        elements.simpleSharesList.innerHTML = '';

        state.beneficiaries.forEach((beneficiary, index) => {
            const row = document.createElement('div');
            row.className = 'share-row';
            row.innerHTML = `
                <span class="share-name">${escapeHtml(beneficiary.name) || `${t.beneficiaryLabel} #${index + 1}`}</span>
                <div class="share-input">
                    <input type="number" min="0" max="100" step="0.1"
                           data-beneficiary="${index}"
                           value="${state.shares[index] || ''}"
                           placeholder="0">
                    <span>%</span>
                </div>
            `;

            row.querySelector('input').addEventListener('input', handleShareInput);
            elements.simpleSharesList.appendChild(row);
        });

        updateSharesTotal();
    }

    function handleShareInput(e) {
        const index = e.target.dataset.beneficiary;
        state.shares[index] = parseFloat(e.target.value) || 0;
        updateSharesTotal();
        updateNavigation();
    }

    function updateSharesTotal() {
        const total = Object.values(state.shares).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
        elements.sharesTotalValue.textContent = total.toFixed(1);

        const container = elements.sharesTotalValue.closest('.shares-total');
        container.classList.remove('error', 'valid');

        if (Math.abs(total - 100) < 0.01) {
            container.classList.add('valid');
        } else if (total > 0) {
            container.classList.add('error');
        }
    }

    let bequestCounter = 0;

    function addBequest() {
        bequestCounter++;
        const template = elements.bequestTemplate.content.cloneNode(true);
        const card = template.querySelector('.bequest-card');

        card.dataset.index = bequestCounter;
        card.querySelector('.bequest-number').textContent = `${t.bequestLabel} #${elements.bequestsList.children.length + 1}`;

        // Populate beneficiary select
        const select = card.querySelector('.bequest-beneficiary');
        state.beneficiaries.forEach((b, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = b.name || `${t.beneficiaryLabel} #${i + 1}`;
            select.appendChild(option);
        });

        // Add event listeners
        card.querySelector('.btn-remove').addEventListener('click', () => removeBequest(card));
        card.querySelectorAll('input, select').forEach(input => {
            input.addEventListener('input', () => {
                collectDistribution();
                updateNavigation();
            });
        });

        elements.bequestsList.appendChild(card);
        updateBequestNumbers();
    }

    function removeBequest(card) {
        card.remove();
        updateBequestNumbers();
        collectDistribution();
        updateNavigation();
    }

    function updateBequestNumbers() {
        const cards = elements.bequestsList.querySelectorAll('.bequest-card');
        cards.forEach((card, index) => {
            card.querySelector('.bequest-number').textContent = `${t.bequestLabel} #${index + 1}`;
        });
    }

    function updateBequestBeneficiarySelects() {
        const selects = elements.bequestsList.querySelectorAll('.bequest-beneficiary');
        selects.forEach(select => {
            const currentValue = select.value;
            select.innerHTML = '<option value="">— Izvēlieties mantinieku —</option>';

            state.beneficiaries.forEach((b, i) => {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = b.name || `${t.beneficiaryLabel} #${i + 1}`;
                select.appendChild(option);
            });

            select.value = currentValue;
        });
    }

    function updateResidualBeneficiarySelect() {
        const select = elements.residualBeneficiary;
        const currentValue = select.value;

        select.innerHTML = `
            <option value="">— Izvēlieties mantinieku —</option>
            <option value="equal">Sadalīt vienādi starp visiem mantinikiem</option>
        `;

        state.beneficiaries.forEach((b, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = b.name || `${t.beneficiaryLabel} #${i + 1}`;
            select.appendChild(option);
        });

        select.value = currentValue;
    }

    function collectDistribution() {
        // Collect shares
        const shareInputs = elements.simpleSharesList.querySelectorAll('input');
        state.shares = {};
        shareInputs.forEach(input => {
            state.shares[input.dataset.beneficiary] = parseFloat(input.value) || 0;
        });

        // Collect bequests
        state.bequests = [];
        const bequestCards = elements.bequestsList.querySelectorAll('.bequest-card');
        bequestCards.forEach(card => {
            state.bequests.push({
                item: card.querySelector('.bequest-item').value.trim(),
                beneficiaryIndex: card.querySelector('.bequest-beneficiary').value,
                condition: card.querySelector('.bequest-condition').value.trim()
            });
        });

        // Collect residual
        state.residualBeneficiary = elements.residualBeneficiary.value;
    }

    // ========================================
    // Step 4: Additional Provisions
    // ========================================

    function toggleExecutorSection(e) {
        state.executor.enabled = e.target.checked;
        elements.executorSection.style.display = e.target.checked ? 'block' : 'none';
    }

    function toggleFuneralSection(e) {
        state.funeralWishes.enabled = e.target.checked;
        elements.funeralSection.style.display = e.target.checked ? 'block' : 'none';
    }

    function toggleConditionsSection(e) {
        state.specialConditions.enabled = e.target.checked;
        elements.conditionsSection.style.display = e.target.checked ? 'block' : 'none';
    }

    function handleExecutorInput() {
        state.executor.name = document.getElementById('executor-name').value.trim();
        state.executor.id = document.getElementById('executor-id').value.trim();
        state.executor.duties = document.getElementById('executor-duties').value.trim();
    }

    function handleFuneralInput() {
        state.funeralWishes.text = document.getElementById('funeral-wishes').value.trim();
    }

    function handleConditionsInput() {
        state.specialConditions.text = document.getElementById('special-conditions').value.trim();
    }

    function collectAdditionalProvisions() {
        handleExecutorInput();
        handleFuneralInput();
        handleConditionsInput();
    }

    // ========================================
    // Risk Analysis
    // ========================================

    function analyzeRisks() {
        state.risks = [];

        // Check for mandatory share (neatņemamā daļa) risks
        const hasSpouse = state.beneficiaries.some(b =>
            b.relation === 'laulātais/laulātā'
        );
        const hasChildren = state.beneficiaries.some(b =>
            b.relation === 'dēls' || b.relation === 'meita'
        );
        const hasCloseFamily = state.beneficiaries.some(b =>
            ['laulātais/laulātā', 'dēls', 'meita', 'māte', 'tēvs'].includes(b.relation)
        );

        // Warning about mandatory share if family members are included
        if (hasCloseFamily) {
            state.risks.push({
                level: 'medium',
                title: t.risks.mandatoryShareTitle,
                description: t.risks.mandatoryShareDesc
            });
        }

        // Single beneficiary risk
        if (state.beneficiaries.length === 1) {
            state.risks.push({
                level: 'low',
                title: t.risks.singleBeneficiaryTitle,
                description: t.risks.singleBeneficiaryDesc
            });
        }

        // Complex conditions risk
        if (state.specialConditions.enabled && state.specialConditions.text.length > 50) {
            state.risks.push({
                level: 'medium',
                title: t.risks.complexConditionsTitle,
                description: t.risks.complexConditionsDesc
            });
        }

        // Missing personal codes
        const missingIds = state.beneficiaries.filter(b => !b.id || !validatePersonalCode(b.id));
        if (missingIds.length > 0) {
            state.risks.push({
                level: 'low',
                title: t.risks.missingBeneficiaryIdTitle,
                description: t.risks.missingBeneficiaryIdDesc
            });
        }

        // Check if non-family members are sole beneficiaries (potential challenge)
        const nonFamilyOnly = state.beneficiaries.every(b =>
            !['laulātais/laulātā', 'dēls', 'meita', 'mazdēls', 'mazmeita', 'māte', 'tēvs', 'brālis', 'māsa'].includes(b.relation)
        );
        if (nonFamilyOnly && state.beneficiaries.length > 0) {
            // Add informational note about potential mandatory share claims
            state.risks.push({
                level: 'high',
                title: 'Iespējamas neatņemamās daļas prasības',
                description: 'Testamentā nav iekļauti tuvi radinieki. Ja jums ir laulātais vai bērni, viņi var pieprasīt neatņemamo daļu neatkarīgi no testamenta. Šādā situācijā ļoti ieteicams konsultēties ar notāru.'
            });
        }
    }

    function renderRiskAnalysis() {
        elements.riskItems.innerHTML = '';

        if (state.risks.length === 0) {
            elements.riskItems.style.display = 'none';
            elements.noRisks.style.display = 'block';
            return;
        }

        elements.riskItems.style.display = 'block';
        elements.noRisks.style.display = 'none';

        // Sort by severity
        const severityOrder = { high: 0, medium: 1, low: 2 };
        state.risks.sort((a, b) => severityOrder[a.level] - severityOrder[b.level]);

        state.risks.forEach(risk => {
            const riskEl = document.createElement('div');
            riskEl.className = `risk-item risk-${risk.level}`;

            const iconMap = { high: '!', medium: '?', low: 'i' };

            riskEl.innerHTML = `
                <div class="risk-icon">${iconMap[risk.level]}</div>
                <div class="risk-content">
                    <h4 class="risk-title">${escapeHtml(risk.title)}</h4>
                    <p class="risk-description">${escapeHtml(risk.description)}</p>
                </div>
            `;

            elements.riskItems.appendChild(riskEl);
        });
    }

    function renderNotaryRecommendation() {
        const hasHighRisk = state.risks.some(r => r.level === 'high');
        const hasMediumRisk = state.risks.some(r => r.level === 'medium');

        let title, desc, className;

        if (hasHighRisk) {
            title = t.notary.recommendHighTitle;
            desc = t.notary.recommendHighDesc;
            className = 'recommend-high';
        } else if (hasMediumRisk) {
            title = t.notary.recommendMediumTitle;
            desc = t.notary.recommendMediumDesc;
            className = '';
        } else {
            title = t.notary.recommendLowTitle;
            desc = t.notary.recommendLowDesc;
            className = '';
        }

        elements.notaryRecommendation.className = 'notary-recommendation ' + className;
        elements.notaryRecommendation.innerHTML = `
            <h4>${escapeHtml(title)}</h4>
            <p>${escapeHtml(desc)}</p>
        `;
    }

    // ========================================
    // Step 5: Result / Text Generation
    // ========================================

    function generateWillText() {
        const lines = [];

        // Header
        lines.push(t.willText.title);
        lines.push('');

        // Opening declaration
        const addressPart = state.testator.address
            ? t.willText.addressPart.replace('{address}', state.testator.address)
            : '';
        const opening = t.willText.opening
            .replace('{name}', state.testator.name)
            .replace('{id}', formatPersonalCode(state.testator.id))
            .replace('{address}', addressPart);
        lines.push(opening);
        lines.push('');

        // Revocation of previous wills
        lines.push(t.willText.revocation);
        lines.push('');

        // Distribution
        if (state.distributionType === 'simple') {
            lines.push(t.willText.heirs);
            lines.push('');

            state.beneficiaries.forEach((b, index) => {
                const share = state.shares[index] || 0;
                if (share > 0) {
                    let beneficiaryDesc = b.name;
                    if (b.id) {
                        beneficiaryDesc += t.willText.personalCode.replace('{id}', formatPersonalCode(b.id));
                    }
                    if (b.relation) {
                        beneficiaryDesc += ` (${b.relation})`;
                    }

                    const shareText = formatShare(share);
                    lines.push(`- ${beneficiaryDesc} — ${shareText} no visa mana mantojuma.`);
                }
            });
            lines.push('');
        } else {
            // Detailed distribution with specific bequests
            if (state.bequests.length > 0) {
                lines.push(t.willText.bequeath);
                lines.push('');

                state.bequests.forEach(bequest => {
                    if (bequest.item && bequest.beneficiaryIndex !== '') {
                        const beneficiary = state.beneficiaries[bequest.beneficiaryIndex];
                        let line = `- ${bequest.item} — ${beneficiary.name}`;
                        if (beneficiary.id) {
                            line += t.willText.personalCode.replace('{id}', formatPersonalCode(beneficiary.id));
                        }
                        if (bequest.condition) {
                            line += `, ${bequest.condition}`;
                        }
                        line += '.';
                        lines.push(line);
                    }
                });
                lines.push('');
            }

            // Residual estate
            if (state.residualBeneficiary) {
                lines.push(t.willText.residual);
                if (state.residualBeneficiary === 'equal') {
                    lines.push(t.willText.residualEqual);
                } else {
                    const residualBeneficiary = state.beneficiaries[state.residualBeneficiary];
                    const idPart = residualBeneficiary.id
                        ? t.willText.personalCode.replace('{id}', formatPersonalCode(residualBeneficiary.id))
                        : '';
                    lines.push(t.willText.residualTo
                        .replace('{name}', residualBeneficiary.name)
                        .replace('{id}', idPart));
                }
                lines.push('');
            }
        }

        // Executor
        if (state.executor.enabled && state.executor.name) {
            const idPart = state.executor.id
                ? t.willText.personalCode.replace('{id}', formatPersonalCode(state.executor.id))
                : '';
            lines.push(t.willText.executor
                .replace('{name}', state.executor.name)
                .replace('{id}', idPart));

            if (state.executor.duties) {
                lines.push(t.willText.executorDuties.replace('{duties}', state.executor.duties));
            }
            lines.push('');
        }

        // Special conditions
        if (state.specialConditions.enabled && state.specialConditions.text) {
            lines.push(t.willText.conditions);
            lines.push(state.specialConditions.text);
            lines.push('');
        }

        // Funeral wishes
        if (state.funeralWishes.enabled && state.funeralWishes.text) {
            lines.push(t.willText.funeral);
            lines.push(state.funeralWishes.text);
            lines.push('');
        }

        // Closing
        lines.push(t.willText.handwritten);
        lines.push('');

        // Date and signature placeholders
        lines.push(t.willText.dateLine);
        lines.push('');
        lines.push('');
        lines.push(t.willText.signatureLine);
        lines.push(`                    (${state.testator.name})`);

        // Render the text
        elements.generatedText.textContent = lines.join('\n');
    }

    function formatPersonalCode(code) {
        if (!code) return '';
        const cleaned = code.replace(/[^0-9]/g, '');
        if (cleaned.length === 11) {
            return cleaned.slice(0, 6) + '-' + cleaned.slice(6);
        }
        return code;
    }

    function formatShare(percentage) {
        // Convert percentage to fraction if it's a nice number
        if (percentage === 100) return t.shares.full;
        if (percentage === 50) return t.shares.half;
        if (Math.abs(percentage - 33.33) < 0.1) return t.shares.third;
        if (Math.abs(percentage - 66.67) < 0.1) return t.shares.twoThirds;
        if (percentage === 25) return t.shares.quarter;
        if (percentage === 75) return t.shares.threeQuarters;
        if (percentage === 20) return t.shares.fifth;

        return `${percentage.toFixed(percentage % 1 === 0 ? 0 : 2).replace('.', ',')}%`;
    }

    function copyGeneratedText() {
        const text = elements.generatedText.textContent;

        navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback();
        }).catch(err => {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showCopyFeedback();
        });
    }

    function showCopyFeedback() {
        const existing = document.querySelector('.copy-success');
        if (existing) existing.remove();

        const feedback = document.createElement('div');
        feedback.className = 'copy-success';
        feedback.textContent = t.textCopied;
        document.body.appendChild(feedback);

        setTimeout(() => {
            feedback.remove();
        }, 2500);
    }

    // ========================================
    // Utilities
    // ========================================

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ========================================
    // Start
    // ========================================

    document.addEventListener('DOMContentLoaded', init);

})();
