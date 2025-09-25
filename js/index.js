var form = document.getElementById('form');
var formData = new FormData(form);

var toggleB = document.getElementById('batt-fait').checked;
var toggleD = document.getElementById('prevoir').checked;
var toggleN = document.getElementById('noted').checked;

var copytextInput = document.getElementById('copytext');
var copyEgrInput = document.getElementById('egr-area');
var flou = document.getElementById('flou');
var popupMusic = document.getElementById('popup-music');
var musicList = document.getElementById('music-list');

var musicPlayer = document.getElementById('musicplayer');

var user;
var niv;
var batt;
var diag;
var devis;
var devisText;
var notesChecked;
var notesText;

var youtubeVideos = [
	{name: 'Test', link:'5qwWsudHHD4'},
	{name: 'Amour Abdenour - 45 minutes', link:'Y485dJYYvfE'},
	{name: 'Matoub Lounes - 5 heures', link:'aIkhEQkXpFc'},
	{name: 'Johnny Hallyday - 1.5 heures', link:'9fYPAgGSJQ4'},
	{name: 'JFK & Tom Misch - 2.7 heures', link:'P-3WRYy3Ys'},
	{name: 'Variété française - 1.9 heures', link:'RlB38Rb0Pk8'},
	{name: 'Michael Jackson - 2.2 heures', link:'63nrQEdcEiQ'},
	{name: 'Red Hot Chili Peppers - 2 heures', link:'sfsQXTZoXcY'},
]


/* ###################### M A I N ###################### */

refreshText();

printMusicList();



/* ###################### F U N C T I O N S ###################### */

function refreshText(){
    formData = new FormData(form);
    
    user = formData.get('user');
    niv = formData.get('niveaux');
    batt = formData.get('batt');
    diag = formData.get('diag');
    devis = formData.get('devis');
    devisText = formData.get('devis');
	notesChecked = formData.get('notes');
	notesText = formData.get('notes');
	
    //console.log(user, niv, batt, diag, devis, devisText);

    /* Gestion utilisateurs */
    var username = '';
    switch(user){
        case '367':
            username = 'Khodir';
            break;
        case '007':
            username = 'Rémi B';
            break;
        case '801':
            username = 'Rémi M';
            break;
        default :
            username = 'Technicien';
    }

    /* Récupération date du jour au format DD/MM/YYYY */
    const date = new Date();

    let day = date.getDate();
    day <= 9 ? day = '0'+day : day;
    let month = date.getMonth() + 1;
    month <= 9 ? month = '0'+month : month;
    let year = date.getFullYear();

    let currentDate = `${day}/${month}/${year}`;

    //console.log(username, niv, batt, diag, devis, devisText, notesChecked, notesText);

    let textBatterie = '';

    if(batt == 'ok')
        textBatterie = 'Test Batterie : OK';
    else if(batt == 'ko')
        textBatterie = 'Test Batterie : À remplacer'

	let textDevis = '';
	
	
	if(devis == 'ras'){
		textDevis = '\n\nR.A.S.';
	}else if(devis == 'prevoir'){
		textDevis = '\n\nÀ prévoir :\n'+document.getElementById('liste').value;
	}else {
		textDevis = '';
	}

    let text = `${username} - ${currentDate}${niv == 'on' ? '\n\nNiveaux / Pressions : OK' : ''}${toggleB ? '\n\n'+textBatterie : ''}${diag == 'on' ? '\n\nVoir compte rendu diagnostic' : ''}${textDevis}${notesChecked ? '\n\nNotes :\n'+document.getElementById('note-liste').value : ''}`;

    copytextInput.value = text;
}

function copierFunc(){
    refreshText();

    copytextInput.select();
    document.execCommand("copy");
}

function reinitFunc(){
    location.reload(true);
}

function copierEgr(){
	copyEgrInput.select();
    document.execCommand("copy");
}
/* ################  DEPRECATED  ################
function egr1(){
    copyEgrInput.value = "Contrôle niveau refroidissement OK\nContrôle \"Message check-control\" aucun code défaut présent & enregistré\nContrôle capteur pression suralimentation OK\nFiche aide EGR rempli et joint au dossier\nVéhicule peut être restitué, radiateur EGR étanche";

	copierEgr();
}
*/

/* ################  DEPRECATED  ################
function egr2(){
	copyEgrInput.value = "Contrôle niveau refroidissement OK\nContrôle \"Message check-control\" code 257 enregristré\nContrôle sortie / entrée radiateur EGR effectué\nABL étanchéité radiateur EGR effectué\nContrôle capteur pression suralimentation OK\nFiche aide EGR rempli et joint au dossier\nVéhicule peut être restitué, radiateur EGR étanche";

	copierEgr();
}
*/

function egr3(){
	copyEgrInput.value = "Remplacement radiateur EGR\nRemplissage circuit LR - Test fuite OK\nMarquage du composant\nRemise à zéro des adaptations\nContrôle capteur pression suralimentation\nEffacement défaut - Protocole zéro défaut\nLavage moteur";
	
	copierEgr();
}

function airConducteur(){
	copyEgrInput.value = "Fait\n\nN° Airbag conducteur : ";
	
	copierEgr();
}

function airPassager(){
	copyEgrInput.value = "Fait\n\nN° Airbag passager : ";
	
	copierEgr();
}

function toggleBatt(){
    toggleB = !toggleB;

    if(toggleB){
        document.getElementById('batt').children[1].style = '';
        document.getElementById('batt').children[2].style = '';
    }else{
        document.getElementById('batt').children[1].style = 'display: none;';
        document.getElementById('batt').children[2].style = 'display: none;';
    }

}

function toggleDevis(toggle){
    if(toggle){
        document.getElementById('devis').children[3].style = '';
    }else{
        document.getElementById('devis').children[3].style = 'display: none;';
    }
}

function toggleNotes(){
    toggleN = !toggleN

    if(toggleN){
        document.getElementById('notes').children[1].style = '';
    }else{
        document.getElementById('notes').children[1].style = 'display: none;';
    }
}

/**
 * Horloge
 */
var timerRunning = false;

function runClock() 
{
  var today   = new Date();
  var hours   = today.getHours();
  var minutes = today.getMinutes();
  var seconds = today.getSeconds();
  var timeValue = hours;
 
  timeValue += ((minutes < 10) ? ":0" : ":") + minutes;
  timeValue += ((seconds < 10) ? ":0" : ":") + seconds;
  document.getElementById("time").value = timeValue;
  timerRunning = true;
}
 
var timerID = setInterval(runClock,1000);

var dayTime = document.getElementById("date");

var d = new Date;
dayTime.innerHTML = d.getDay()+"/"+(d.getMonth()+1)+"/"+d.getFullYear();

const today = new Date();
const yyyy = today.getFullYear();
let mm = today.getMonth() + 1;
let dd = today.getDate();

if (dd < 10) dd = '0' + dd;
if (mm < 10) mm = '0' + mm;

const formattedDate = dd + '/' + mm + '/' + yyyy;

dayTime.innerHTML = formattedDate;

function clearSelection() {
    var sel;
    if ( (sel = document.selection) && sel.empty ) {
        sel.empty();
    } else {
        if (window.getSelection) {
            window.getSelection().removeAllRanges();
        }
        var activeEl = document.activeElement;
        if (activeEl) {
            var tagName = activeEl.nodeName.toLowerCase();
            if ( tagName == "textarea" ||
                    (tagName == "input" && activeEl.type == "text") ) {
                // Collapse the selection to the end
                activeEl.selectionStart = activeEl.selectionEnd;
            }
        }
    }
}

/* ------------------------------------ ACTIONS EN BOURSE BMW ------------------------------------------------------*/
const apiKey = 'THWWHFHI1H49FXDG'; // clé Alpha Vantage
const symbol = 'BMW.DE';

// Fonction pour récupérer les données boursières historiques
async function getStockData() {
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  const timeSeries = data['Time Series (Daily)'];

  if (!timeSeries) {
	console.error("Erreur : données non récupérées");
	return { labels: [], prices: [] };
  }

  const labels = Object.keys(timeSeries).slice(0, 30).reverse(); // 30 derniers jours
  const prices = labels.map(date => parseFloat(timeSeries[date]['4. close']));
  return { labels, prices };
}

// Fonction pour récupérer la capitalisation boursière
async function getMarketCap() {
  const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.MarketCapitalization;
}

// Fonction pour récupérer le prix de l'action aujourd'hui
async function getCurrentPrice() {
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=1min&apikey=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  const timeSeries = data['Time Series (1min)'];

  if (!timeSeries) {
	console.error("Erreur : données intraday non récupérées");
	return null;
  }

  // Récupérer le dernier prix disponible
  const latestTime = Object.keys(timeSeries)[0];
  const latestPrice = parseFloat(timeSeries[latestTime]['4. close']);
  return latestPrice;
}

// Fonction pour afficher tout ça
async function renderChart() {
  const { labels, prices } = await getStockData();
  const marketCap = await getMarketCap();
  const currentPrice = await getCurrentPrice();

  // Affichage du prix actuel
  document.getElementById('current-price').innerText =
	currentPrice ? `Prix actuel de l'action : $${currentPrice.toFixed(2)} USD`
				 : "Prix actuel indisponible.";

  // Affichage de la capitalisation boursière
  document.getElementById('market-cap').innerText =
	marketCap ? `Capitalisation boursière : ${Number(marketCap).toLocaleString()} USD`
			  : "Capitalisation indisponible.";

  // Création du graphique
  const ctx = document.getElementById('stockChart').getContext('2d');
  new Chart(ctx, {
	type: 'line',
	data: {
	  labels,
	  datasets: [{
		label: 'Cours de clôture (USD)',
		data: prices,
		borderColor: 'green',
		fill: false,
		tension: 0.1
	  }]
	},
	options: {
	  responsive: true,
	  scales: {
		x: {
		  title: { display: true, text: 'Date' }
		},
		y: {
		  title: { display: true, text: 'Prix ($)' }
		}
	  }
	}
  });
}

renderChart();

let timerInterval;
let running = false;
let seconds = 0;
let minutes = 0;

const timerDisplay = document.getElementById('timer');
const startPauseBtn = document.getElementById('startPauseBtn');

function formatTime() {
    let formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    let formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
    return `${formattedMinutes}:${formattedSeconds}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTime();
}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        updateTimerDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function toggleStartPause() {
    if (running) {
        // Si le chrono est en marche, on le met en pause
        stopTimer();
        startPauseBtn.textContent = 'Démarrer';
    } else {
        // Si le chrono est en pause, on le démarre
        startTimer();
        startPauseBtn.textContent = 'Pause';
    }
    running = !running;
}

function resetTimer() {
    stopTimer();
    minutes = 0;
    seconds = 0;
    updateTimerDisplay();
    startPauseBtn.textContent = 'Démarrer';
    running = false;
}

function showList() {
	flou.style = "";
	popupMusic.style = "";
}

function closePopup() {
	flou.style = "display: none;";
	popupMusic.style = "display: none;";
}

function printMusicList() {
	console.log(youtubeVideos);
	
	musicList.innerHTML = ""
	
	for(let i = 0; i < youtubeVideos.length; i++){
		musicList.innerHTML = musicList.innerHTML + "<div class=\"music-item\" onclick=\"startPlaying(" + i + ")\"><p>" + youtubeVideos[i].name + "</p></div>";
	}
}

function startPlaying(index) {
	closePopup();
	
	console.log(youtubeVideos[index].link);
	musicPlayer.src = 'https://www.youtube.com/embed/'+youtubeVideos[index].link;
}