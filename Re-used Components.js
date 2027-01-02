import TimeValues from './TimeValues.js'







export const TIME_FORMAT_STRINGS = [false, true]; // hh:mm; only
export const ZERO = 0;
export const ZERO_PLAIN_TEXT = 'zero';
export const NO_OP = ZERO;
export const STR_LEN_ZERO = '';
export const KÝ_SỐ_MỘT = '1';

let bFullScreen = true;




/***
 * [; nr] research export / import the JavaScript language's feature
 * 
 * 
 */


/***
 * 
 * class Logger
 * function toggleFullScreen()
 * 
 * 
 */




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



 function fullScreenZoom(isZoomFull = true) {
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


export async function toggleFullScreen() {
    try {
        fullScreenZoom(bFullScreen);
        bFullScreen = !bFullScreen;
    } catch (ex) {
        console.error(ex.toString());
    }
}


// 1. Helper function to check actual internet access
// async 
async function isNetworkThrough() {
    // Quick check: If the browser says we are offline, we are definitely offline
    const online = navigator.onLine;
    if (!online) {
        return false;
    }

    try {
        // Perform a lightweight 'HEAD' request to avoid downloading data
        // Use a cache-busting timestamp so the browser doesn't give a false positive from cache
        const response = await fetch('/favicon.ico', {
            method: 'HEAD',
            cache: 'no-store'
        });

        // If the status is in the 200-299 range, the network is through
        return response.ok;
    } catch (error) {
        // A network failure (e.g., DNS down, captive portal) will trigger this catch block
        return false;
    }
}

export { isNetworkThrough };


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
const Sleep = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

export { Sleep };


/***
 * [; nr] extend the JS class Logger to make it a mini-system to replace Browser Debugger
 *
 * still very soon; keep using Vanilla JavaScript
 * 
 * 
 *
 */ 


 export default class Logger {
 
    /***
     * purpose to use logging capability to replace Inspect functionality of browsers
     * of course if do debugging CSS we still need Debugger tools of browswer
     * log outputs to console as well as files on disks
     * --> log outputs to files is very limited through vanilla JavaScript  
     * 
     * INFO
     *  ˚˚˚ function name; timestamp; message
     * 
     * VERBOSE
     *  ˚˚˚ method name; class name; timestamp; message(s)
     * 
     * DEBUG
     *  ˚˚˚ method+class name; timestamp; variable(s) on the broad space; message(s)
     * 
     * IN_DETAIL
     *  ˚˚˚ method+class name; timestamp; variable(s) on broad; call-stack on deep space; message(s)
     * 
     * SYSTEM_LOG
     *  ˚˚˚ browers; OS infor; weather conditions; user accounts; ...
     * 
     * 
     *  // I love Annabel therefore I prefer Anna than Va^n
     * 
     */

    #logLevel = Logger.Constants.INFOR;
    static #logger = null;
    #timeVal;
    static Initialized = null;


    /***
     * 
     * pour full of information into the Logger
     * depends on Log Level we have messages logged
     * 
     *     
     */


    constructor() {
        Logger.Initialized = false;
    }

    initializeLogging() {
        
        if (Logger.Initialized == false) {
            this.#timeVal = new TimeValues(false); // don't log the TimeVal which is used for Logger 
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

    set TimeVal(value) { 
        
        /***
         * this setter will be called after timeVal successfully retrieve values through timeTheRecentMoment()
         * 
         */
        
        if (!value || value instanceof TimeValues == false) return;
        
        this.#timeVal = value;
        this.logInfor('now using Time values from time server !!!');
    }

    static getLogger() { // Singleton Design Pattern
        
        if (Logger.#logger == null) {
            Logger.#logger = new Logger();
        }

        return Logger.#logger;
    }

    static DEFAULT = 0;
    static #htmlString = null;
    #ctrHandle = null;

    set ControlHandle(idControl) {
        if (!idControl) return;

        this.#ctrHandle = idControl;

    }


    logginFullMessage(message, functionName = Logger.DEFAULT, timestamp = Logger.DEFAULT, //infor
                        className = Logger.DEFAULT, lineNumber = Logger.DEFAULT, callStack = Logger.DEFAULT, // verbose
                        variables = Logger.DEFAULT, inputParams = Logger.DEFAULT, outputRet = Logger.DEFAULT, // debug
                        ...systemInfor /* system_log */) {
        switch (this.#logLevel) {
            case Logger.Constants.INFOR:
                Logger.#htmlString = this.logInfor(message);    
            break;
            
            case Logger.Constants.VERBOSE:
                logVerbose(message);
                break;
            
            case Logger.Constants.DEBUG:
                Logger.#htmlString = this.logDebug(message, functionName, timestamp,
                                                    className, lineNumber, callStack,
                                                    variables, inputParams, outputRet);
                break;
            
            case Logger.Constants.IN_DETAIL:
                break;
            
            default: // LOG_SYSTEM
                break;
        }

        // showLogInControl();
        document.getElementById(this.#ctrHandle).innerHTML += Logger.#htmlString + `<br />`;
    }

    // INFO
    // ˚˚˚ function name (caller's name); timestamp; message
    //
    logInfor(message, bCallerName = true) {   
        
        if (Logger.Initialized == false) {
            this.initializeLogging();
        }

        let bTimeStamp = true;
        let timeStamp = bTimeStamp ? this.#timeVal.formatTime(ZERO, true) : STR_LEN_ZERO;
        let strMsg = bTimeStamp ? '[' + timeStamp + ']' : STR_LEN_ZERO;

        let method = bCallerName ? (new Error()).stack?.split("\n")[3]?.trim().split(" ")[1] : null;
        method = typeof bCallerName === 'string' ? bCallerName : method;
        strMsg += method ? '[' + method + ']' : STR_LEN_ZERO;
        
        strMsg = strMsg.trim();
        while (strMsg.length < Logger.Constants.STANDARD_HEADER_LENGTH) {
            strMsg += ' ';
        }
        
        strMsg += message;
        strMsg += `<br />`;
        
        return strMsg;
    }

    //VERBOSE
    // ˚˚˚ method name; class name; timestamp; message(s)
    logVerbose(message, className = null, ...variables) {

    }

    //* DEBUG
    // ˚˚˚ method+class name; timestamp; variable(s) on the broad space; message(s)
    // 
    logDebug(message, functionName = Logger.DEFAULT, timestamp = Logger.DEFAULT, //infor
                        className = Logger.DEFAULT, lineNo = Logger.DEFAULT, callStack = Logger.DEFAULT, // verbose
                        variables = Logger.DEFAULT, inputParams = Logger.DEFAULT, outputRet = Logger.DEFAULT, // debug
                        ) {

        if (Logger.Initialized == false) {
            this.initializeLogging();
        }

        let bTimeStamp = true;
        let timeStamp = bTimeStamp ? this.#timeVal.formatTime(ZERO, true) : STR_LEN_ZERO;
        let strMsg = bTimeStamp ? '[' + timeStamp + ']' : STR_LEN_ZERO;

        let bCallerName = true;
        let err = new Error();
        var caller_line = err.stack.split("\n")[4];
        var index = caller_line.indexOf("at ");
        lineNo = caller_line.slice(index+2, caller_line.length);
        let method = bCallerName ? err.stack?.split("\n")[3]?.trim().split(" ")[1] : null;
        method = typeof bCallerName === 'string' ? bCallerName : method;
        strMsg += method ? '[' + method + ']' : STR_LEN_ZERO;
        strMsg += className !== Logger.DEFAULT ?  '[' + className + ']' : STR_LEN_ZERO;
        strMsg += ' ' + message;
        strMsg += `<br />`;

        strMsg += `<div><span style='display: inline; font-style: italic;'>    line number: `;
        strMsg += `</span>`;
        strMsg += lineNo != Logger.DEFAULT ? lineNo : STR_LEN_ZERO;
        strMsg +=`</div>`;
      

        strMsg += `<div><span style='display: inline; font-style: italic;'>    variables: `;
        strMsg += `</span>`;
        strMsg += variables != Logger.DEFAULT ? variables.toString() : STR_LEN_ZERO;
        strMsg +=`</div>`;
     

        strMsg += `<div><span style='display: inline; font-style: italic;'>    input parameters: `;
        strMsg += `</span>`;
        strMsg += inputParams != Logger.DEFAULT ? inputParams.toString() : STR_LEN_ZERO;
        strMsg +=`</div>`;
  

        strMsg += `<div><span style='display: inline; font-style: italic;'>    output: `;
        strMsg += `</span>`;
        strMsg += outputRet != Logger.DEFAULT ? outputRet.toString() : STR_LEN_ZERO;
        strMsg +=`</div>`;
    
        
        strMsg = strMsg.trim();
        while (strMsg.length < Logger.Constants.STANDARD_HEADER_LENGTH) {
            strMsg += ' ';
        }
        
        strMsg += `<br />`;

        return strMsg;

    }

    //* IN_DETAIL
    // ˚˚˚ method+class name; timestamp; variable(s) on broad; call-stack on deep space; message(s)
    //
    logInDetail(message, listOfVariables, ...callstacks) {

    }
     
    //* SYSTEM_LOG
    // ˚˚˚ browers; OS infor; weather conditions; user accounts; ...
    //
    logSystem(message, bTimeStamp, className, method, browser, version, input, output, lineNumber, ...variables) { 
        
        /***
         * TBD
         *  
         */ 

    }

}

Object.freeze(Logger.DEFAULT);



Logger.Constants = class {

    static get INFOR() {
        return 0;
    }

    static get VERBOSE() {
        return 1;
    }

    static get DEBUG() {
        return 2;
    }

    static get IN_DETAIL() {
        return 3;
    }

    static get LOG_SYSTEM() {
        return 4;
    }

    static get STANDARD_HEADER_LENGTH() {
        return 100;
    } // 10 100 1000 -10000 100k 1000k 10M -100M 1000M (10k)M (100k)M -{ 1MM, 1kb } 10kb ...
  
}















