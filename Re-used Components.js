const LONG_FORM_SHIFT = 0;
const MID_FORM_SHIFT = 1;
const SHORT_FORM_SHIFT = 2;

const DATE_FULL_FORM = 0;
const DATE_MID_FORM = 1;
const DATE_SHORT_FORM = 2;

const TIME_FORMAT_STRINGS = [false, true]; // hh:mm; only
const ZERO = 0;
const ZERO_PLAIN_TEXT = 'zero';
const NO_OP = ZERO;
const STR_LEN_ZERO = '';
const KÝ_SỐ_MỘT = '1';

let bFullScreen = true;






/***
 * [; nr] replace Today by hereDay 'N' etc.
 * 
 * 
 */ // --> done
 

// [; nr] implement using read-only properties 
// --> done

// leave it here 4 historical purpose
// class TimeConstants {
    /*** 
     * has been moved to a class belongs to TimeValues class 
     * 
     * */
// }

/***
 * [; nr] research 'N' apply logging component(s) instead of simple default console.log()
 * 
 * INFO
 * DEBUG
 * DETAILEDLY
 * LOG_SYSTEM
 * 
 * 
 */


// function sleep(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
// } // <-- [; nr] double check this function
  // --> done [comment out the function]


function fullscreenZoom(isZoomFull = true) {
    try {
        if (isZoomFull == true) {
            document.documentElement.requestFullscreen()
                .catch((err) => {
                    console.error(`Error attempting to enable fullscreen: ${err.message}`);
                });
        } else {
            document.exitFullscreen();
        }
    } catch(ex) {

    }
}


/***
 * [; nr] check the coding convention to see if using all capitalized first letter 4 words in static method naming
 * 
 * 
 */ // --> done [use the existing method naming convention]


function toggleFullscreen() {
    try {
        fullscreenZoom(bFullScreen);
        bFullScreen = !bFullScreen;
    } catch (ex) {
        console.error(ex.toString());
    }
}


// 1. Helper function to check actual internet access
// async 
function isNetworkThrough() {
    // Quick check: If the browser says we are offline, we are definitely offline
    // if (!navigator.onLine) {
    //     return false;
    // }

    return navigator.onLine;

    try {
        // Perform a lightweight 'HEAD' request to avoid downloading data
        // Use a cache-busting timestamp so the browser doesn't give a false positive from cache
        // const response = await fetch('/favicon.ico', {
        //     method: 'HEAD',
        //     cache: 'no-store'
        // });

        // If the status is in the 200-299 range, the network is through
        return response.ok;
    } catch (error) {
        // A network failure (e.g., DNS down, captive portal) will trigger this catch block
        return false;
    }
}

// 2. Application Logic: Using the check before your actual fetch
// async function loadData() {
//     const online = await isNetworkThrough();

//     if (!online) {
//         console.warn("No internet connection. Fetch aborted.");
//         alert("You appear to be offline. Please check your network connection.");
//         return;
//     }

//     // Proceed with your actual fetch request safely
//     try {
//         const response = await fetch('https://example.com');
//         if (!response.ok) throw new Error('Server error');
//         const data = await response.json();
//         console.log("Data loaded successfully:", data);
//     } catch (err) {
//         console.error("Fetch execution failed:", err);
//     }
// }



 class Logger {
 
    /***
     * purpose to use logging capability to replace Inspect functionality of browsers
     * of course if do debugging CSS we still need Debugger tools of browswer
     * log outputs to console as well as files on disks  
     * 
     * INFO
     * DEBUG
     * DETAILEDLY
     * LOG_SYSTEM
     *       
     * 
     * 
     *  // I love Annabel therefore I prefer Anna than Va^n
     * 
     */

    #logLevel = Logger.Constants.INFO;
    static #logger = null;
    #timeVal;
    static Initialized = null;
    #fName;
    #isTextFileExport = false;

    constructor(timeVal = null) {
        this.#timeVal = timeVal ? timeVal : new TimeValues();
        this.#timeVal.useDefaultValues();
        Logger.Initialized = false;
        this.#fName = '.\\log-local-file.tex'
        this.#isTextFileExport = false; // <-- when working w/ Nodejs this feature will be revisited
    }

    async initializeLogging() {
        
        if (Logger.Initialized == false) {
            await this.#timeVal.timeTheRecentMoment();
            
            Logger.Initialized = true;
            this.logInfor('logging functionality is ready !!!');
        }
    }

    get LogLevel() {
        return this.#logLevel;
    }

    set LogLevel(value) {
        this.#logLevel = value;
    }

    static getLogger() { // Singleton Design Pattern
        if (Logger.#logger == null)
            Logger.#logger = new Logger();

        return Logger.#logger;
    }

    exportText(message) {
        let file = new File(this.#fName);
        file.open("a"); // open file with write access
        file.writeln(message);
        file.close();
    }

    async logInfor(message, bTimeStamp = true, bCallerName = true) {   
        
        if (Logger.Initialized == false) {
            await this.initializeLogging();
        }

        let timeStamp = bTimeStamp ? this.#timeVal.formatTime(ZERO, true) : STR_LEN_ZERO;
        let strMsg = bTimeStamp ? '[' + timeStamp + ']' : STR_LEN_ZERO;

        let method = bCallerName ? (new Error()).stack?.split("\n")[2]?.trim().split(" ")[1] : null;
        method = typeof bCallerName === 'string' ? bCallerName : method;
        strMsg += method ? '[' + method + ']' : STR_LEN_ZERO;
        strMsg += strMsg.length > 0 ? '    ' + message : message;
        
        this.#isTextFileExport ? this.exportText(strMsg) : console.log(strMsg);
    }

    logDebug(message, bTimeStamp, method, className = null, ...variables) {

    }

    logDetailedly(message, bTimeStamp, method, className = null, callstack = null, input = null, output = null, lineNumber = null, ...variables) {

    }

    logLogSystem(message, bTimeStamp, className, method, browser, version, input, output, lineNumber, ...variables) { 
        
        /***
         * TBD
         *  
         */ 

    }




}

Logger.Constants = class {

    static get INFO() {
        return 0;
    }

    static get DEBUG() {
        return 1;
    }

    static get DETAILEDLY() {
        return 2;
    }

    static get LOG_SYSTEM() {
        return 3;
    }
  
}




/***
https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[2026-12-1]

https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[2026-12-9]
{"LunarYear":"丙午年，馬","LunarDate":"十一月初一"}

十一月初一 9
十一月初二 10
十一月初三 11
十一月初四 12
十一月初五 13
十一月初六 14
十一月初七 15
十一月初八 16
十一月初九 17
十一月初十 18
十一月十一 19
十一月十二 20
十一月十三 21
十一月十四 22
十一月十五 23
十一月十六 24
十一月十七 25
十一月十八 26
十一月十九 27
十一月二十 28
十一月廿一 29
十一月廿二 30
十一月廿三 31
十一月廿四 1
十一月廿五 2
十一月廿六 3
十一月廿七 4
十一月廿八 5
十一月廿九 6
十一月廿十 7
十二月初一 8
十二月初二 9



Ngày mồng một tháng 11 9
Ngày mồng hai tháng 11 10
Ngày mồng ba tháng 11 11
Ngày mồng bốn tháng 11 12
Ngày mồng năm tháng 11 13
Ngày mồng sáu tháng 11 14
Ngày mồng bảy tháng 11 15
Ngày mồng tám tháng 11 16
Ngày mồng chín tháng 11 17
Ngày mười tháng 11 18
Ngày mười một tháng 11 19
Ngày mười hai tháng 11 20
Ngày mười ba tháng 11 21
Ngày mười bốn tháng 11 22
Ngày mười lăm tháng 11 23
Ngày mười sáu tháng 11 24
Ngày mười bảy tháng 11 25
Ngày mười tám tháng 11 26
Ngày mười chín tháng 11 27
Ngày hai mươi tháng 11 28
Ngày hai mươi mốt tháng 11 29
Ngày hai mươi hai tháng 11 30
Ngày hai mươi ba tháng 11 31
Ngày hai mươi bốn tháng 11 1
Ngày hai mươi lăm tháng 11 2
Ngày hai mươi sáu tháng 11 3
Ngày hai mươi bảy tháng 11 4
Ngày hai mươi tám tháng 11 5
Ngày hai mươi chín tháng 11 6
Ngày ba mươi tháng 11 7
Ngày mồng một tháng 12 8
Ngày mồng hai tháng 12 9



*/









