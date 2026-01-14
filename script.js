/**
 * DÉPUTÉ SIMULATOR - Logique du jeu
 * Gestion des votes, scoring et résultats
 */

class DeputeSimulator {
    constructor() {
        this.currentVoteIndex = 0;
        this.userVotes = {};
        this.totalVotes = VOTES.length;
        
        this.screens = {
            intro: document.getElementById('screen-intro'),
            vote: document.getElementById('screen-vote'),
            results: document.getElementById('screen-results')
        };
        
        this.init();
    }
    
    init() {
        // Boutons de navigation
        document.getElementById('btn-start').addEventListener('click', () => this.startGame());
        document.getElementById('btn-restart').addEventListener('click', () => this.restart());
        document.getElementById('btn-share').addEventListener('click', () => this.shareResults());
        document.getElementById('btn-skip').addEventListener('click', () => this.skipVote());
        
        // Boutons de vote
        document.querySelectorAll('.vote-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vote = e.currentTarget.dataset.vote;
                this.castVote(vote);
            });
        });
    }
    
    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });
        this.screens[screenName].classList.add('active');
        this.screens[screenName].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    startGame() {
        this.currentVoteIndex = 0;
        this.userVotes = {};
        this.showScreen('vote');
        this.displayCurrentVote();
    }
    
    displayCurrentVote() {
        const vote = VOTES[this.currentVoteIndex];
        
        // Mise à jour du header
        document.getElementById('vote-counter').textContent = 
            `Vote ${this.currentVoteIndex + 1}/${this.totalVotes}`;
        document.getElementById('progress-fill').style.width = 
            `${((this.currentVoteIndex) / this.totalVotes) * 100}%`;
        
        // Mise à jour du document
        document.getElementById('doc-type').textContent = vote.type;
        document.getElementById('doc-date').textContent = vote.date;
        document.getElementById('doc-title').textContent = vote.title;
        document.getElementById('doc-context').textContent = vote.context;
        document.getElementById('doc-content').textContent = vote.content;
        document.getElementById('doc-stakes').textContent = vote.stakes;
        
        // Animation de transition
        const document_el = document.querySelector('.vote-document');
        document_el.style.animation = 'none';
        document_el.offsetHeight; // Trigger reflow
        document_el.style.animation = 'slideInLeft 0.5s ease-out';
    }
    
    castVote(vote) {
        const currentVote = VOTES[this.currentVoteIndex];
        this.userVotes[currentVote.id] = vote;
        
        // Animation du bouton
        const btn = document.querySelector(`.vote-btn.vote-${vote}`);
        btn.style.transform = 'scale(1.05)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 200);
        
        // Passer au vote suivant
        this.nextVote();
    }
    
    skipVote() {
        const currentVote = VOTES[this.currentVoteIndex];
        this.userVotes[currentVote.id] = 'skip';
        this.nextVote();
    }
    
    nextVote() {
        this.currentVoteIndex++;
        
        if (this.currentVoteIndex >= this.totalVotes) {
            // Fin du jeu
            this.showResults();
        } else {
            this.displayCurrentVote();
        }
    }
    
    calculateResults() {
        const results = {
            voteCounts: { pour: 0, contre: 0, abstention: 0, skip: 0 },
            partyScores: {},
            deputyScores: []
        };
        
        // Comptage des votes utilisateur
        Object.values(this.userVotes).forEach(vote => {
            results.voteCounts[vote]++;
        });
        
        // Calcul de la compatibilité avec chaque parti
        Object.keys(PARTIES).forEach(partyId => {
            let matches = 0;
            let totalComparable = 0;
            
            VOTES.forEach(vote => {
                const userVote = this.userVotes[vote.id];
                const partyVote = vote.partyVotes[partyId];
                
                if (userVote && userVote !== 'skip') {
                    totalComparable++;
                    
                    if (userVote === partyVote) {
                        matches += 1;
                    } else if (
                        (userVote === 'abstention' && partyVote !== 'abstention') ||
                        (userVote !== 'abstention' && partyVote === 'abstention')
                    ) {
                        // Demi-point si l'un s'abstient
                        matches += 0.5;
                    }
                }
            });
            
            const score = totalComparable > 0 ? (matches / totalComparable) * 100 : 0;
            results.partyScores[partyId] = Math.round(score);
        });
        
        // Calcul de la compatibilité avec chaque député
        DEPUTY_VOTES.forEach(deputy => {
            let matches = 0;
            let totalComparable = 0;
            
            VOTES.forEach(vote => {
                const userVote = this.userVotes[vote.id];
                const deputyVote = deputy.votes[vote.id];
                
                if (userVote && userVote !== 'skip') {
                    totalComparable++;
                    
                    if (userVote === deputyVote) {
                        matches += 1;
                    } else if (
                        (userVote === 'abstention' || deputyVote === 'abstention') &&
                        userVote !== deputyVote
                    ) {
                        matches += 0.5;
                    }
                }
            });
            
            const score = totalComparable > 0 ? (matches / totalComparable) * 100 : 0;
            results.deputyScores.push({
                ...deputy,
                score: Math.round(score)
            });
        });
        
        // Tri des députés par score
        results.deputyScores.sort((a, b) => b.score - a.score);
        
        return results;
    }
    
    showResults() {
        this.showScreen('results');
        const results = this.calculateResults();
        
        // Affichage du résumé
        document.getElementById('total-pour').textContent = results.voteCounts.pour;
        document.getElementById('total-abstention').textContent = results.voteCounts.abstention;
        document.getElementById('total-contre').textContent = results.voteCounts.contre;
        
        // Affichage des scores par parti
        this.displayPartyResults(results.partyScores);
        
        // Affichage du député le plus proche
        this.displayClosestDeputy(results.deputyScores[0]);
        
        // Affichage du détail des votes
        this.displayVotesDetail();
    }
    
    displayPartyResults(partyScores) {
        const container = document.getElementById('party-results');
        container.innerHTML = '';
        
        // Tri des partis par score
        const sortedParties = Object.entries(partyScores)
            .sort((a, b) => b[1] - a[1]);
        
        sortedParties.forEach(([partyId, score], index) => {
            const party = PARTIES[partyId];
            
            const item = document.createElement('div');
            item.className = 'party-item';
            item.style.animationDelay = `${index * 0.1}s`;
            
            item.innerHTML = `
                <div class="party-info">
                    <div class="party-color" style="background: ${party.color}"></div>
                    <div>
                        <div class="party-name">${party.name}</div>
                        <div class="party-full-name">${party.fullName}</div>
                    </div>
                </div>
                <div class="party-bar-container">
                    <div class="party-bar" style="width: 0%; background: ${party.color}"></div>
                </div>
                <div class="party-score">${score}%</div>
            `;
            
            container.appendChild(item);
            
            // Animation de la barre
            setTimeout(() => {
                item.querySelector('.party-bar').style.width = `${score}%`;
            }, 100 + index * 100);
        });
    }
    
    displayClosestDeputy(deputy) {
        const container = document.getElementById('closest-deputy');
        const party = PARTIES[deputy.party];
        
        // Emoji basé sur le genre
        const emoji = deputy.gender === 'F' ? '👩‍💼' : '👨‍💼';
        
        container.innerHTML = `
            <div class="deputy-photo">${emoji}</div>
            <div class="deputy-info">
                <h3>${deputy.name}</h3>
                <span class="deputy-party" style="background: ${party.color}; color: white;">
                    ${party.name} — ${party.fullName}
                </span>
                <p class="deputy-match">
                    Compatibilité : <strong>${deputy.score}%</strong>
                </p>
            </div>
        `;
    }
    
    displayVotesDetail() {
        const container = document.getElementById('votes-detail');
        container.innerHTML = '';
        
        VOTES.forEach(vote => {
            const userVote = this.userVotes[vote.id];
            
            const item = document.createElement('div');
            item.className = 'vote-detail-item';
            
            let badgeClass = userVote || 'skip';
            let badgeText = this.getVoteLabel(userVote);
            
            item.innerHTML = `
                <div class="vote-detail-title">${vote.title}</div>
                <span class="vote-detail-badge ${badgeClass}">${badgeText}</span>
            `;
            
            container.appendChild(item);
        });
    }
    
    getVoteLabel(vote) {
        const labels = {
            'pour': 'Pour',
            'contre': 'Contre',
            'abstention': 'Abstention',
            'skip': 'Passé'
        };
        return labels[vote] || 'Passé';
    }
    
    restart() {
        this.currentVoteIndex = 0;
        this.userVotes = {};
        this.showScreen('intro');
    }
    
    shareResults() {
        const results = this.calculateResults();
        const sortedParties = Object.entries(results.partyScores)
            .sort((a, b) => b[1] - a[1]);
        
        const topParty = PARTIES[sortedParties[0][0]];
        const topScore = sortedParties[0][1];
        
        const text = `🏛️ Député Simulator - Mes résultats\n\n` +
            `Je suis le plus compatible avec ${topParty.fullName} (${topScore}%) !\n\n` +
            `📊 ${results.voteCounts.pour} pour | ${results.voteCounts.abstention} abstention | ${results.voteCounts.contre} contre\n\n` +
            `Faites le test : [lien]`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Député Simulator - Mes résultats',
                text: text
            }).catch(() => {
                this.copyToClipboard(text);
            });
        } else {
            this.copyToClipboard(text);
        }
    }
    
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Résultats copiés dans le presse-papier !');
        }).catch(() => {
            alert('Impossible de copier les résultats.');
        });
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    window.game = new DeputeSimulator();
});

