/**
 * DÉPUTÉ SIMULATOR - Données
 * Votes réels et positions des groupes parlementaires
 */

// Groupes parlementaires de l'Assemblée nationale
const PARTIES = {
    LFI: {
        id: 'LFI',
        name: 'LFI',
        fullName: 'La France Insoumise',
        color: '#cc2443',
        description: 'Gauche radicale, écosocialisme'
    },
    PS: {
        id: 'PS',
        name: 'PS',
        fullName: 'Parti Socialiste',
        color: '#ff8080',
        description: 'Gauche sociale-démocrate'
    },
    EELV: {
        id: 'EELV',
        name: 'EELV',
        fullName: 'Écologistes',
        color: '#00c000',
        description: 'Écologie politique'
    },
    RE: {
        id: 'RE',
        name: 'Renaissance',
        fullName: 'Renaissance (ex-LREM)',
        color: '#ffcc00',
        description: 'Centre, libéralisme progressiste'
    },
    LR: {
        id: 'LR',
        name: 'LR',
        fullName: 'Les Républicains',
        color: '#0066cc',
        description: 'Droite conservatrice et libérale'
    },
    RN: {
        id: 'RN',
        name: 'RN',
        fullName: 'Rassemblement National',
        color: '#0d378a',
        description: 'Droite nationale-populiste'
    }
};

// Députés fictifs mais représentatifs
const DEPUTIES = [
    // LFI
    { name: 'Mathilde Panot', party: 'LFI', gender: 'F' },
    { name: 'François Ruffin', party: 'LFI', gender: 'M' },
    { name: 'Clémentine Autain', party: 'LFI', gender: 'F' },
    { name: 'Alexis Corbière', party: 'LFI', gender: 'M' },
    { name: 'Manuel Bompard', party: 'LFI', gender: 'M' },
    
    // PS
    { name: 'Boris Vallaud', party: 'PS', gender: 'M' },
    { name: 'Valérie Rabault', party: 'PS', gender: 'F' },
    { name: 'Olivier Faure', party: 'PS', gender: 'M' },
    { name: 'Christine Pires Beaune', party: 'PS', gender: 'F' },
    
    // EELV
    { name: 'Julien Bayou', party: 'EELV', gender: 'M' },
    { name: 'Sandrine Rousseau', party: 'EELV', gender: 'F' },
    { name: 'Eva Sas', party: 'EELV', gender: 'F' },
    { name: 'Benjamin Lucas', party: 'EELV', gender: 'M' },
    
    // Renaissance
    { name: 'Aurore Bergé', party: 'RE', gender: 'F' },
    { name: 'Sylvain Maillard', party: 'RE', gender: 'M' },
    { name: 'Roland Lescure', party: 'RE', gender: 'M' },
    { name: 'Prisca Thevenot', party: 'RE', gender: 'F' },
    { name: 'Guillaume Kasbarian', party: 'RE', gender: 'M' },
    
    // LR
    { name: 'Olivier Marleix', party: 'LR', gender: 'M' },
    { name: 'Aurélien Pradié', party: 'LR', gender: 'M' },
    { name: 'Annie Genevard', party: 'LR', gender: 'F' },
    { name: 'Éric Ciotti', party: 'LR', gender: 'M' },
    
    // RN
    { name: 'Marine Le Pen', party: 'RN', gender: 'F' },
    { name: 'Jordan Bardella', party: 'RN', gender: 'M' },
    { name: 'Sébastien Chenu', party: 'RN', gender: 'M' },
    { name: 'Laure Lavalette', party: 'RN', gender: 'F' }
];

// Votes réels ou basés sur des débats réels à l'Assemblée nationale
const VOTES = [
    {
        id: 1,
        type: 'PROJET DE LOI',
        date: '2023',
        title: 'Réforme des retraites — Report de l\'âge légal à 64 ans',
        context: 'Le gouvernement propose de repousser l\'âge légal de départ à la retraite de 62 à 64 ans, et d\'accélérer l\'allongement de la durée de cotisation à 43 ans dès 2027.',
        content: 'Ce texte prévoit le relèvement progressif de l\'âge légal de départ à la retraite, ainsi que diverses mesures concernant l\'emploi des seniors, les carrières longues et la pénibilité.',
        stakes: 'Enjeu majeur : équilibre financier du système de retraites vs impact social sur les travailleurs, notamment ceux ayant commencé à travailler tôt ou exerçant des métiers pénibles.',
        partyVotes: {
            LFI: 'contre',
            PS: 'contre',
            EELV: 'contre',
            RE: 'pour',
            LR: 'pour',
            RN: 'contre'
        }
    },
    {
        id: 2,
        type: 'PROJET DE LOI',
        date: '2023',
        title: 'Loi immigration — Durcissement des conditions d\'accueil',
        context: 'Le texte vise à réformer la politique migratoire française en durcissant les conditions d\'accès aux titres de séjour et en facilitant les expulsions.',
        content: 'Restriction de l\'accès aux prestations sociales pour les étrangers, suppression de l\'aide médicale d\'État (AME) remplacée par une aide d\'urgence, durcissement du regroupement familial.',
        stakes: 'Équilibre entre contrôle de l\'immigration et respect des droits fondamentaux des personnes migrantes. Impact sur l\'intégration et l\'accès aux soins.',
        partyVotes: {
            LFI: 'contre',
            PS: 'contre',
            EELV: 'contre',
            RE: 'pour',
            LR: 'pour',
            RN: 'pour'
        }
    },
    {
        id: 3,
        type: 'AMENDEMENT',
        date: '2022',
        title: 'Rétablissement de l\'ISF (Impôt de Solidarité sur la Fortune)',
        context: 'Proposition de rétablir l\'ISF, supprimé en 2017 et remplacé par l\'IFI (Impôt sur la Fortune Immobilière), pour taxer l\'ensemble du patrimoine des plus fortunés.',
        content: 'Rétablissement d\'un impôt progressif sur le patrimoine net taxable supérieur à 1,3 million d\'euros, incluant les actifs financiers.',
        stakes: 'Justice fiscale et redistribution des richesses vs attractivité économique du territoire et risque d\'exil fiscal.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'abstention'
        }
    },
    {
        id: 4,
        type: 'PROPOSITION DE LOI',
        date: '2024',
        title: 'Légalisation du cannabis récréatif',
        context: 'Proposition de légaliser le cannabis pour les adultes, avec encadrement strict de la production, distribution et consommation.',
        content: 'Création d\'un monopole d\'État pour la vente, limitation de la teneur en THC, interdiction de la publicité et de la vente aux mineurs. Revenus estimés à 2 milliards d\'euros.',
        stakes: 'Santé publique, lutte contre le trafic et les réseaux criminels, liberté individuelle vs risques sanitaires et message envoyé à la jeunesse.',
        partyVotes: {
            LFI: 'pour',
            PS: 'abstention',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'contre'
        }
    },
    {
        id: 5,
        type: 'PROJET DE LOI',
        date: '2023',
        title: 'Programmation militaire 2024-2030 — Hausse du budget Défense',
        context: 'Dans un contexte de guerre en Ukraine et de tensions internationales, le gouvernement propose d\'augmenter significativement le budget de la Défense.',
        content: 'Budget porté à 413 milliards d\'euros sur 7 ans, modernisation de la dissuasion nucléaire, renforcement des capacités cyber et spatiales, recrutement de personnels.',
        stakes: 'Souveraineté nationale et capacité de défense vs allocation des ressources publiques vers d\'autres priorités (social, écologie).',
        partyVotes: {
            LFI: 'contre',
            PS: 'abstention',
            EELV: 'contre',
            RE: 'pour',
            LR: 'pour',
            RN: 'pour'
        }
    },
    {
        id: 6,
        type: 'AMENDEMENT',
        date: '2022',
        title: 'Interdiction des jets privés',
        context: 'Amendement proposant d\'interdire l\'usage des jets privés sur le territoire français pour lutter contre les émissions de CO2.',
        content: 'Interdiction des vols en jets privés sauf motif impérieux (médical, sécurité nationale), avec amendes dissuasives pour les contrevenants.',
        stakes: 'Urgence climatique et exemplarité des plus riches vs liberté économique et compétitivité du transport aérien français.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'contre'
        }
    },
    {
        id: 7,
        type: 'PROJET DE LOI',
        date: '2021',
        title: 'Extension de la PMA à toutes les femmes',
        context: 'Projet d\'ouvrir la procréation médicalement assistée (PMA) aux couples de femmes et aux femmes seules.',
        content: 'Accès à la PMA sans condition de stérilité ou de couple hétérosexuel, prise en charge par la Sécurité sociale, accès aux origines pour les enfants nés de don.',
        stakes: 'Égalité des droits et évolution sociétale vs conception traditionnelle de la famille et questionnements éthiques.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'pour',
            LR: 'contre',
            RN: 'contre'
        }
    },
    {
        id: 8,
        type: 'PROPOSITION DE LOI',
        date: '2024',
        title: 'Constitutionnalisation de l\'IVG',
        context: 'Inscription du droit à l\'interruption volontaire de grossesse dans la Constitution française.',
        content: 'Modification de l\'article 34 de la Constitution pour garantir la liberté de la femme de recourir à l\'IVG, rendant ce droit plus difficile à remettre en cause.',
        stakes: 'Protection des droits des femmes face aux reculs observés dans d\'autres pays vs question du périmètre de la Constitution.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'pour',
            LR: 'abstention',
            RN: 'pour'
        }
    },
    {
        id: 9,
        type: 'AMENDEMENT',
        date: '2023',
        title: 'Sortie du nucléaire d\'ici 2040',
        context: 'Amendement visant à inscrire dans la loi l\'arrêt progressif de toutes les centrales nucléaires françaises.',
        content: 'Fermeture échelonnée des 56 réacteurs, développement massif des énergies renouvelables, plan de reconversion pour les salariés de la filière.',
        stakes: 'Risques du nucléaire et gestion des déchets vs indépendance énergétique et énergie décarbonée face au changement climatique.',
        partyVotes: {
            LFI: 'pour',
            PS: 'abstention',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'contre'
        }
    },
    {
        id: 10,
        type: 'PROJET DE LOI',
        date: '2023',
        title: 'Réforme de l\'assurance chômage — Durcissement des conditions',
        context: 'Le gouvernement souhaite réformer les règles de l\'assurance chômage pour inciter au retour à l\'emploi.',
        content: 'Réduction de la durée d\'indemnisation, durcissement des conditions de refus d\'offre d\'emploi, contrôle renforcé des demandeurs d\'emploi.',
        stakes: 'Lutte contre le chômage et incitation à l\'emploi vs protection des demandeurs d\'emploi et qualité des emplois proposés.',
        partyVotes: {
            LFI: 'contre',
            PS: 'contre',
            EELV: 'contre',
            RE: 'pour',
            LR: 'pour',
            RN: 'abstention'
        }
    },
    {
        id: 11,
        type: 'PROPOSITION DE LOI',
        date: '2024',
        title: 'Interdiction de l\'élevage intensif',
        context: 'Proposition d\'interdire progressivement les élevages industriels pour des raisons de bien-être animal et environnementales.',
        content: 'Fin de l\'élevage en cage d\'ici 2027, normes minimales d\'espace et d\'accès à l\'extérieur, soutien financier à la reconversion des exploitations.',
        stakes: 'Bien-être animal et impact environnemental vs compétitivité agricole et prix de l\'alimentation.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'contre'
        }
    },
    {
        id: 12,
        type: 'AMENDEMENT',
        date: '2022',
        title: 'Taxation des superprofits des entreprises énergétiques',
        context: 'Dans un contexte de crise énergétique, proposition de taxer les bénéfices exceptionnels des entreprises du secteur de l\'énergie.',
        content: 'Contribution exceptionnelle de 25% sur les superprofits réalisés par les entreprises énergétiques, fléchée vers un chèque énergie pour les ménages.',
        stakes: 'Justice fiscale et redistribution en période de crise vs compétitivité des entreprises et risque de répercussion sur les prix.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'pour'
        }
    },
    {
        id: 13,
        type: 'PROJET DE LOI',
        date: '2024',
        title: 'Service national universel obligatoire',
        context: 'Proposition de rendre obligatoire le Service National Universel (SNU) pour tous les jeunes de 18 ans.',
        content: 'Séjour de cohésion de 2 semaines obligatoire, mission d\'intérêt général de 2 semaines, possibilité d\'engagement volontaire de 3 mois. Coût estimé à 2 milliards par an.',
        stakes: 'Cohésion nationale et engagement citoyen vs coût budgétaire et contrainte sur la liberté des jeunes.',
        partyVotes: {
            LFI: 'contre',
            PS: 'contre',
            EELV: 'contre',
            RE: 'pour',
            LR: 'pour',
            RN: 'pour'
        }
    },
    {
        id: 14,
        type: 'PROPOSITION DE LOI',
        date: '2023',
        title: 'Reconnaissance du vote blanc',
        context: 'Proposition de comptabiliser les votes blancs comme suffrages exprimés et d\'annuler l\'élection si le vote blanc arrive en tête.',
        content: 'Les bulletins blancs sont comptés séparément et intégrés aux suffrages exprimés. Si le vote blanc est majoritaire, l\'élection est annulée et de nouveaux candidats doivent se présenter.',
        stakes: 'Expression démocratique du mécontentement vs stabilité institutionnelle et risque de blocage politique.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'abstention',
            RN: 'pour'
        }
    },
    {
        id: 15,
        type: 'AMENDEMENT',
        date: '2024',
        title: 'SMIC à 1600€ net',
        context: 'Amendement proposant de revaloriser le SMIC pour atteindre 1600€ net mensuel (contre environ 1400€ actuellement).',
        content: 'Revalorisation immédiate du salaire minimum à 1600€ net, puis indexation sur l\'inflation et la croissance. Allègement de charges pour les TPE/PME.',
        stakes: 'Pouvoir d\'achat et dignité des travailleurs vs compétitivité des entreprises et risque sur l\'emploi.',
        partyVotes: {
            LFI: 'pour',
            PS: 'pour',
            EELV: 'pour',
            RE: 'contre',
            LR: 'contre',
            RN: 'pour'
        }
    }
];

// Génération des votes simulés pour chaque député basés sur leur parti
// Avec une légère variation pour plus de réalisme
function generateDeputyVotes() {
    const deputyVotes = [];
    
    DEPUTIES.forEach(deputy => {
        const votes = {};
        const partyId = deputy.party;
        
        VOTES.forEach(vote => {
            const partyPosition = vote.partyVotes[partyId];
            
            // 85% de chance de suivre la ligne du parti, 15% de variation
            const random = Math.random();
            if (random < 0.85) {
                votes[vote.id] = partyPosition;
            } else if (random < 0.92) {
                // Vote différent mais cohérent
                if (partyPosition === 'pour') {
                    votes[vote.id] = 'abstention';
                } else if (partyPosition === 'contre') {
                    votes[vote.id] = 'abstention';
                } else {
                    votes[vote.id] = Math.random() > 0.5 ? 'pour' : 'contre';
                }
            } else {
                // Vote opposé (rare)
                if (partyPosition === 'pour') {
                    votes[vote.id] = 'contre';
                } else if (partyPosition === 'contre') {
                    votes[vote.id] = 'pour';
                } else {
                    votes[vote.id] = Math.random() > 0.5 ? 'pour' : 'contre';
                }
            }
        });
        
        deputyVotes.push({
            ...deputy,
            votes: votes
        });
    });
    
    return deputyVotes;
}

// On génère les votes des députés une fois au chargement
const DEPUTY_VOTES = generateDeputyVotes();

