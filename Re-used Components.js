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


/***
 * [; nr] check the coding convention to see if using all capitalized first letter 4 words in static method naming
 * 
 * 
 */ // --> done [use the existing method naming convention]


/***
 * [; nr] improve the JavaScript class TimeValues
 * 
 * 
 */

class TimeValues {

    /***
     * [; nr] check how many ways to construct a JavaScript class; are there things like ctor overloading .?
     * 
     * 
     */ // --> done

    static ERROR = Number.MIN_SAFE_INTEGER; // in fact; define constant(s)

    #callback = null;
    #h = null;
    #m = null;
    #s = null;
    // #ms;
    // #freshTimeLevels;

    #logger;

    constructor(updatePlatonTime = null) { 
        /***
         * [Request 4 Comments]
         * @recent time due to not necessary to set TimeValues therefore leave the ctor as it is
         * 
         */ 

        /***
         * [; nr] re-write this ctor using APIs to query time sever(s) to have up-to-date values
         * 
         * 
         */ // --> done
  
        this.useDefaultValues(); // use default values needed 4 logging feature to work; although it might not a correct time value
        
        this.#callback = updatePlatonTime;
        this.idcb = null;

        // this.#freshTimeLevels = new TimeValues.Constants.FreshTimeLevels();
        setInterval(() => this.timeTheRecentMoment(), TimeValues.Constants.CANH_GIỜ_TÍNH_THEO_MIÊU_LY_GIÂY);

        // init logger after Timevalues' ctor .5 second
        setTimeout(() => this.initializeLogging(), 500);
    }

    initializeLogging() {
        this.#logger = Logger.getLogger(this); // this will have value for being used to init logger
        this.timeTheRecentMoment(this.#callback == null ? false : true); // do measure the recent moment 4b the logger is enable
    } 

    /***
     * [; nr] check how to use async / await appropriately
     * 
     * 
     */ // --> done

    async timeTheRecentMoment(bUpdateGUI = false) {

        /***
        * [; nr] change this method to use async / await
        * 
        */ // --> done
        // this.#logger.logInfor("timeTheRecentMoment gets called");
        let strJsonThoiGian = TimeValues.ERROR;
        
        try {

            let response = await fetch('http://localhost:8080/api/TimeRequester');  
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            strJsonThoiGian = await response.json();
            const [, gioPhut] = strJsonThoiGian.split(" ");
            
            this.#logger ? this.#logger.logInfor("Response from DLL: " + gioPhut, true, 'timeTheRecentMoment') : NO_OP;
            
            const [hh, mm, ss] = gioPhut.split(":");    
            this.Hour = parseInt(hh);
            this.Minute = parseInt(mm);
            this.Second = parseInt(ss);

            if (bUpdateGUI == true && this.#callback) {
                this.#callback(this);
            }

            return;
        }
        catch (error) 
        {

            // This catches the "Failed to fetch" error gracefully
            // console.error('Network error or CORS issue occurred:', error);
        
            this.#logger ? this.#logger.logInfor('Use the time queried from Windows OS as a replacement ...') : NO_OP;
            
        }
        finally 
        {
            /***
             * [; nr] complete this method so that in case of error(s) contacting time server; use time from the OS
             * 
             * 
             */ // --> done

            // clearTimeout(timeout);

            if (strJsonThoiGian === TimeValues.ERROR) {
                
                this.#logger ? this.#logger.logInfor("[timeTheRecentMoment] finally block - use default values!") : NO_OP;

                this.useDefaultValues();
                if (bUpdateGUI == true && this.#callback) {
                    this.#callback(this);
                }
            }
        }
    }

    static isValidGioPhut(hour, minute, second) {
        let ret = true;

        if (hour < 0 || hour >= 24) ret = false;
        if (minute < 0 || minute >= 60) ret = false;
        if (second < 0 || second >= 60) ret = false;

        return ret;
     }

    async remainingTimeTillEndOfTheDay(level = TimeValues.Constants.FreshTimeLevels.LevelBig) {

        /***
         * 
         * level = 0 --> hours
         * level = 1 --> minutes
         * level = 2 --> seconds
         * level = 3 --> milliseconds
         * level = 4 --> milliseconds + 1
         * 
         * 
         */

        await this.timeTheRecentMoment();

        let ret = 0;
        let passedTime = 0;
        switch (level) {
            case TimeValues.Constants.FreshTimeLevels.LevelOne:
                ret = DateValues.Constants.ONE_DAY_IN_MINUTES - (this.#h * TimeValues.Constants.ONE_HOUR_IN_MINUTES + this.#m);
                break;

            case TimeValues.Constants.FreshTimeLevels.LevelTwo:
                passedTime = this.#h * TimeValues.Constants.ONE_HOUR_IN_MINUTES 
                                + this.#m * TimeValues.Constants.WAN_MINUTE_IN_SECONDS 
                                + this.#s;
                ret = DateValues.Constants.ONE_DAY_IN_SECONDS - passedTime;
                break;

            case TimeValues.Constants.FreshTimeLevels.LevelThree:
                passedTime = this.#h * TimeValues.Constants.WAN_HOUR_IN_MILLISECONDS
                                + this.#m * TimeValues.Constants.WAN_MINUTE_IN_MILLISECONDS 
                                + this.#s * TimeValues.Constants.WAN_SECOND_IN_MILLISECONDS;
                ret = DateValues.Constants.ONE_DAY_IN_MILLISECONDS - passedTime;

                // console.log('passed hours: ' + this.h);
                // console.log('pass minutes: ' + this.m);
                // console.log('pass seconds: ' + this.s);              
                // console.log('remaining time till end of the day: ' + ret);
                break;

            case TimeValues.Constants.FreshTimeLevels.LevelFour:
                passedTime = this.#h * TimeValues.Constants.ONE_HOUR_IN_MINUTES 
                                + this.#m * TimeValues.Constants.WAN_MINUTE_IN_SECONDS 
                                + this.#s * TimeValues.Constants.WAN_SECOND_IN_MILLISECONDS;
                ret = DateValues.Constants.ONE_DAY_IN_MILLISECONDS - (passedTime + 10);
                break;

            default: // LevelBig
                ret = TimeValues.Constants.WAN_DAY_IN_HOURS - this.#h;
                break;
        }

        return ret;
    }

    addHours(hours) {
        if (hours <= 0) return;

        this.#h = (this.#h + hours) % 24;
    }

    subtractInRangeHours(hours) {
        if (hours <= 0 || hours > this.#h) return;

        this.h -= hours;
    }

    formatTime(additionalHours = 0, bSecond = false) {
        let tmp = this.#h + additionalHours;
        let ret = '';
        
        if (tmp >= 0) { 
            let hh = String(tmp % 24).padStart(2, '0');
            let mm = String(this.#m).padStart(2, '0');
            let ss = String(this.#s).padStart(2, '0');
            
            ret = `${hh}:${mm}` + (bSecond ? `:${ss}` : '');
        }
        
        return ret;
    }

    increaseSecond() {
        ++this.#s;
        if (this.#s == 60) {
            this.#s = 0;
            ++this.#m;
            if (this.#m == 60) {
                this.#m = 0;
                ++this.#h;
                if (this.#h == 24) {
                    this.#h = 0;
                    // this.#hereDay = new Date();
                }
            }
        }
        
        if (this.#callback) this.#callback(this);
    }

    increaseMinute() {
        ++this.#m;
        if (this.#m == 60) {
            this.#m = 0;
            ++this.#h;
            if (this.#h == 24) {
                this.#h = 0;
                // this.#hereDay = new Date();
            }
        }

        if (this.#callback) this.#callback(this);
    }

    updateTimeWithIntervalOneSecond() { // for time value; in HH:MM:SS
        let fractionOfASecond = ((new Date()).getMilliseconds()) % TimeValues.Constants.ONE_SECOND_IN_MILLISECONDS;
        let duration = TimeValues.Constants.ONE_SECOND_IN_MILLISECONDS - fractionOfASecond; // will be elapsed duration in milliseconds
        
        if (this.idcb) clearInterval(this.idcb);

        setTimeout(() => { 
            this.idcb = setInterval(() => this.increaseSecond(), TimeValues.Constants.ONE_SECOND_IN_MILLISECONDS);
            this.increaseSecond();
        }, duration);
    }

    /***
     * [; nr] check the usage of this method
     * 
     */ // --> done
    updateTimeWithIntervalOneMinute() { // for time value; in HH:MM
        
        /*** [; nr] consider to implement using milliseconds instead  */ 
        /// --> done

        /***
         * [; nr] fix a bug which can be in hereDay.getSeconds()
         * 
         * 
         */ // --> done [the bug's not here; it is handled by, focus event handler of the calling page's]

        const HereDay = new Date();
        let PassingSeconds = HereDay.getSeconds(); // passed seconds of the current minute
        let PassingMilliseconds = HereDay.getMilliseconds(); // passing milliseconds of the current second

        // elapsed time to be used in setTimeout
        const OneMinute = TimeValues.Constants.WAN_MINUTE_IN_MILLISECONDS;
        const OneThousand = TimeValues.Constants.WAN_SECOND_IN_MILLISECONDS;
        const RemainingOfHereMinuteInMilliseconds = OneMinute - (PassingSeconds * OneThousand + PassingMilliseconds); 
        
        console.log(RemainingOfHereMinuteInMilliseconds);
        
        if (this.idcb) clearInterval(this.idcb);

        setTimeout(() => {
            this.#s = 0;
            this.idcb = setInterval(() => this.increaseMinute(), TimeValues.Constants.WAN_MINUTE_IN_MILLISECONDS);
            this.increaseMinute(); // doesn't cost much
        }, RemainingOfHereMinuteInMilliseconds + 12); // 12 milli-seconds added
    }

    set CallBack(f) {
        this.#callback = f;
    }

    get Hour() {
        if (!this.#h) {
            this.timeTheRecentMoment();
        }

        return this.#h;
    }
    
    set Hour(value) {
        this.#h = value;
    }

    get Minute() {
        if (!this.#m) {
            this.timeTheRecentMoment();
        }

        return this.#m;
    }

    set Minute(value) {
        this.#m = value;
    }

    get Second() {
        if (!this.#s) {
            this.timeTheRecentMoment();
        }

        return this.#s;
    }

    set Second(value) {
        this.#s = value;
    }

    clearTimerId() {
        this.idcb ? clearInterval(this.idcb) : NO_OP;
    }

    useDefaultValues() {
        let hereDay = new Date();
        
        this.#h = hereDay.getHours();
        this.#m = hereDay.getMinutes();
        this.#s = hereDay.getSeconds();
        // this.#ms = this.hereDay.getMilliseconds();
    }

}

Object.freeze(TimeValues.ERROR);


TimeValues.Constants = class {

    // static WAN_SECOND_IN_MILLISECONDS = 1000;
    // static CANH_GIỜ_TÍNH_THEO_MIÊU_LY_GIÂY = 7200000; // two hours, 1_CANH_GIỜ
    // static WAN_MINUTE_IN_SECONDS = 60;
    // static WAN_MINUTE_IN_MILLISECONDS = 60000;

    static #oneSecondInMilliseconds = 1000;
    static #oneMinuteInMilliseconds = 60000;
    static #oneMinuteInSeconds = 60;
    static #oneHourInMilliseconds = 3600000; 

    static get WAN_SECOND_IN_MILLISECONDS() {
        return TimeValues.Constants.#oneSecondInMilliseconds;
    }

    static get ONE_SECOND_IN_MILLISECONDS() {
        return 1000;
    }

    static get CANH_GIỜ_TÍNH_THEO_MIÊU_LY_GIÂY() {
        return 7200000;
    }

    static get WAN_MINUTE_IN_SECONDS() {
        return TimeValues.Constants.#oneMinuteInSeconds;
    }

    static get WAN_MINUTE_IN_MILLISECONDS() {
        return TimeValues.Constants.#oneMinuteInMilliseconds;
    }

    static get ONE_MINUTE_IN_MILLISECONDS() {
        return 60000;
    }

    static get ONE_HOUR_IN_MINUTES() {
        return 60;
    }

    static get WAN_HOUR_IN_MILLISECONDS() {
        return TimeValues.Constants.#oneHourInMilliseconds;
    }

}

TimeValues.Constants.FreshTimeLevels = class {

    static #levelBig = 0;
    static #levelOne = 1;
    static #levelTwo = 2;
    static #levelThree = 3;
    static #levelFour = 4;

    static get LevelBig() {
        return TimeValues.Constants.FreshTimeLevels.#levelBig;
    }

    static get LevelOne() {
        return TimeValues.Constants.FreshTimeLevels.#levelOne;
    }

    static get LevelTwo() {
        return TimeValues.Constants.FreshTimeLevels.#levelTwo;
    }

    static get LevelThree() {
        return TimeValues.Constants.FreshTimeLevels.#levelThree;
    }

    static get LevelFour() {
        return TimeValues.Constants.FreshTimeLevels.#levelFour;
    }

}



/***
 *   [; nr] write code 4 JS class DateValues to use in Elte Calendar
 *
 * this class will hold values of Gregorian timestamp 'N' they are converted to Elte equivalances when needed
 * 
 * 
 *
 */ // --> done

class DateValues {
    
    /** Here Date Values */
    
    /** Set Date Values */

    static HOSE = 11;

    #digitalYear; // elte year is a string; while Gregorian year is a number && in Computers it's represented by digit(s)
    #mtIdx; // represent month index in gregorian calendar
    #dtIdx; // sole-date index of the gregorian month
    #dyIdx; // day index in the week
    #wkNo; // week number in the elte year

    #hereDigiYear; // here digital gregorian year
    #hmtIdx; // here month index
    #hdtIdx; // here sole-date index
    #hdyIdx; // here day index
    #hwkNo; // here week number

    #setDigiYear; //
    #smtIdx; //
    #sdtIdx;
    #sdyIdx;
    #swkNo;

    #timeVal;
    hereDay;

    static CURRENT_YEAR = 2020;
    static CURRENT_YEAR_STRING = 'current_year';
    static CURRENT_MONTH = 'Cô Độc Mình Ên';
    static CURRENT_DAY = 'Đang Ngồi Thư Viện'; // today

    static USE_HERE_DAY = 0;
    // static #LeapYear = false;
    static NGÀY_NHÌ = 2; //Iteration.STANDARD_FORM_OF_DATE_FORMAT_STRINGS

    #cUnit;
    #helpers;

    static ERROR = Number.MIN_SAFE_INTEGER;
    #logger;

    #bFullMoon;

    constructor(callbackUpdateGUI = null, yr = DateValues.USE_HERE_DAY, mt = -1, dt = -1) {

        if (DateValues.Helpers.isValidNumeric(yr, mt, dt) == false) return; // invalid parameters
        
        this.callbackUpdateGUI = callbackUpdateGUI;
        this.useDefaultValues();
        this.#helpers = new DateValues.Helpers(this);
        this.#bFullMoon = false;
        this.#logger = Logger.getLogger();

        if (yr == DateValues.USE_HERE_DAY) { // == 0

            this.#cUnit = new CulaUnit(DateValues.getYearNumberOnly(DateValues.#Now));
            this.timeTheDay(callbackUpdateGUI ? true : false); // use Here Date Values
          
        } else {
            /* use Set Date Values */

            /***
             * [; nr] code a function to check validity of parameters'
             * 
             */ // --> done

            if (DateValues.isValidGregorianMonth(mt) == false) return;
            this.#mtIdx = mt;
                        
            if (CulaUnit.isValidGregorianYear(yr) == false) return;
            this.#digitalYear = yr;
            this.#cUnit = new CulaUnit(this.#digitalYear);

            if (this.isValidGregorianSoleDate(dt) == false) return;
            this.#dtIdx = dt;

            this.#setDigiYear = yr; // yr > -1
            this.#smtIdx = mt;
            this.#sdtIdx = dt;
            // DateValues.#LeapYear = DateValues.isLeapYear(this.#setDigiYear); // [; nr] why is this variable a static variable .? <-- done
            this.#sdyIdx = (new Date(this.#setDigiYear, this.#smtIdx, this.#sdtIdx)).getDay();
            this.#swkNo = DateValues.getWeekNumber(this, this.#setDigiYear, 
                            this.#smtIdx, this.#sdtIdx, DateValues.toTuesdayFirst(this.#sdyIdx)); // <-- modify OR code a new function
                                                                                                    // --> new function implemented
            this.useSetValues();

            if (this.callbackUpdateGUI) {
                this.callbackUpdateGUI(this); // to render the calendar when the day's values change
                // console.log('function callback is called; to render the calendar');
            }
           
        }

        // when an instance of this class is created it will know when the current day ends
        // when the current day comes to finish it should update date values to the next day
        // --> use class TimeValues to keep track of time when it's been initialized;
        //          'N' when current day completes
        //

        this.#timeVal = new TimeValues();
        if (callbackUpdateGUI) {
            this.refreshGUIOnTomorrow();
        }

    }

    async refreshGUIOnTomorrow() {
         let duration = await this.#timeVal.remainingTimeTillEndOfTheDay(TimeValues.Constants.FreshTimeLevels.LevelThree) 
                        + TimeValues.Constants.WAN_MINUTE_IN_SECONDS * TimeValues.Constants.WAN_SECOND_IN_MILLISECONDS; // 1 minute added

        this.#logger.logInfor('time to possibly update GUI 4, Elte Calendar: ' + duration.toString());
                        
        setTimeout(() => {

            setInterval(() => {
                this.timeTheDay(true);
            }, DateValues.Constants.ONE_DAY_IN_MILLISECONDS); // will be run every day 4b the first day
            
            // this.#firstTimeCalledBySetTimeOut = true;

            /***
             * [; nr] check this again; seems that it's ahead of the time 2 minutes therefore callback won't change the GUI
             * 
             */ // --> done
            this.timeTheDay(true); // will be run @the beginning of the next day's

        }, duration); 
    }

    isValidGregorianSoleDate(paramSoleDateIdx, paramElteMonthIdx) {
        let ret = true;
        
        // if (paramYear < 1) ret = false;
        // if (paramMonthIdx < 0 || paramMonthIdx >= DateValues.Constants.ONE_YEAR_IN_MONTHS) ret = false;
        
        /***
         * [; nr] refine this code segment
         * 
         * 
         */ // --> done
        
        let dayCount = this.#cUnit.DayCountInElteMonths[paramElteMonthIdx];
        if (paramSoleDateIdx < 1 || paramSoleDateIdx > dayCount) {
            ret = false;
        }

        return [ret, dayCount];
    }

    static isValidGregorianMonth(paramMonth) {
        return 0 <= paramMonth && paramMonth < DateValues.Constants.ONE_YEAR_IN_MONTHS;
    }

    static isValidElteMonth(paramElteMonth) {
        return DateValues.isValidGregorianMonth(paramElteMonth);
    }

    static isValidElteDateString(strNgayNhi) {
        let bValid = true;
        let errorMsg = null;
        let arrayDOBStr = strNgayNhi.split(/\s+/);
        let elteMonth = null;
        
        if (arrayDOBStr.length < 3) {
            errorMsg = 'Please use the format "M1 27 current_year+6"';
            bValid = false;
        } else if ((elteMonth = DateValues.getElteFromElteMonth(arrayDOBStr[0])) == DateValues.ERROR) {
            errorMsg = 'Wrong Elte month entered';
            bValid = false;
        } else { 
            let [bVlid, grMonthIdx] = CulaUnit.isValidElteYear(arrayDOBStr[2], elteMonth);

            if (bVlid == DateValues.ERROR) { 
                errorMsg = 'Wrong Elte year entered';
                bValid = false;
            } else if (CulaUnit.isValidElteSoleDate(arrayDOBStr[1], grMonthIdx) == DateValues.ERROR) {
                errorMsg = 'Wrong Elte sole date entered';
                bValid = false;
            }
        }

        return [bValid, errorMsg];
    }

    /***
     * [; nr] code a function to convert back && forth from Gregorian to Elte Calendar date
     * standardElteDate <-- được gọi là ngày nhì
     * 
     * 
     * input param will use the format, "Magha 10 current_year+6"
     * 
     * 
     */ // --> done in converting Elte values to Gregorian values

     /***
      * [; nr] fix a bug when jumping to days like, 'DEC 31 current_year' <-- it cannot 'cause it's February in Gregorian Calendar
      * 
      * 
      */

    fromElteDate(standardElteDate) { 
        let arr = standardElteDate.trim().split(/\s+/); 
        let d = parseInt(arr[1]);
        let m = Iteration.revertElteMonthIdx(arr[0]);
        let bValidElteDate = !(m === -1 || arr.length < 3);

        if (bValidElteDate == false) return;

        let bAddOneYear = m < 2 ? true : false;
        let y = Iteration.revertElteYear(arr[2], bAddOneYear);
        if (CulaUnit.isValidElteYearInDigits(y) == false) return;
        this.#cUnit = new CulaUnit(y);

        if (DateValues.isValidElteMonth(m) == false) return;

        let elteMonthIdx = DateValues.convertToElteMonthIdx(m);
        let [ret, maxDayInMonth] = this.isValidGregorianSoleDate(d, elteMonthIdx);
        if (ret == false) {
            d = maxDayInMonth; 
        }

        this.#setDigiYear = y;
        this.#smtIdx = m;
        this.#sdtIdx = d;
        this.#sdyIdx = (new Date(this.#setDigiYear, this.#smtIdx, this.#sdtIdx)).getDay(); // index of the day in its week; 0..6
        this.#swkNo = DateValues.getWeekNumber(this, this.#setDigiYear, 
                        this.#smtIdx, this.#sdtIdx, DateValues.toTuesdayFirst(this.#sdyIdx));
        
        this.useSetValues();

        if (this.callbackUpdateGUI) {
            this.callbackUpdateGUI(this, false); // to render the calendar when the day's values change
            this.#logger.logInfor('callbackUpdateGUI() is called; to render the calendar');
        }
    }

    static convertToElteMonthIdx(monthIdx) { // monthIdx = 0..11 <-- valid
        let ret = -1;
        let bInvalid = monthIdx < 0 || monthIdx >= DateValues.Constants.ONE_YEAR_IN_MONTHS;
        
        if (!bInvalid) { // nếu ko bất thường
            ret = monthIdx < 2 ? monthIdx + 10 : monthIdx - 2;
        }

        return ret;
    }

    static getElteFromElteMonth(elteMonth) { 
        
        /***
         * if year then Year No
         * if sole date then Sole Date Idx
         * if day then Day Index
         * if week then Week No <-- yes we don't use Week Index !!
         * --> [month, month being displayed in string data type] if month then Month Index OR Month No .?
         * --> therefore; name the method, 'getElteFromElteMonth()' which will return position of the month in year 
         * 
         */

        /***
         * [; nr][refactor code]
         * In consideration of limited spaces,
         *       + Year then yearNo
         *       + Sole Date in a month then soleDateIdx
         *       + Day in a week then dayIndex
         *       + Month then monthLoc
         *       + Week then weekNo    
         * 
         * If Gregorian values then needless to add prefix
         * If Elte values then add elte- prefix
         * Shift values are read-only ones therefore define later if possible
         * 
         * 
         */
        
        let ret = DateValues.ERROR;

        switch (elteMonth) {
            case 'Athen':
            case 'a':
                ret = 0;
                break;

            case 'Duo':
            case 'd':
                ret = 1;
                break;

            case 'Magha':
            case 'm':
                ret = 2;
                break;

            case 'Qaru':
            case 'q':
                ret = 3;
                break;

            case 'Felle':
            case 'f':
                ret = 4;
                break;

            case 'Yune':
            case 'y':
                ret = 5;
                break;

            case 'SEPT':
            case 'S':
                ret = 6;
                break;

            case 'OCT':
            case 'O':
                ret = 7;
                break;

            case 'NOV':
            case 'N':
                ret = 8;
                break;

            case 'DEC':
            case 'D':
                ret = 9;
                break;

            case 'Palm':
            case 'p':
                ret = 10;
                break;

            case 'Hose':
            case 'h':
                ret = 11;
                break;

            default:
                break;
        }

        return ret;
    }

    
    /***
     * [; nr] consider to revise shifts in a day; decide whether time shitfs will follow VNMese OR working style
     * 
     * 
     */ // --> done [no-op]

    getShiftOfTheday(hr, mi, longShort = LONG_FORM_SHIFT) {
        
        let sf = "H'T"; // Here shifT
        if (4 <= hr && hr < 12) {
            switch(longShort) {
                case LONG_FORM_SHIFT:
                    sf = 'iTm'; // in ð morning
                    break;

                case MID_FORM_SHIFT:
                    sf = 'Tm'; // the morning
                    break;

                case SHORT_FORM_SHIFT:
                    sf = 'm'; // morning
                    break;

                default: 
                    break;
            }
        } else if (12 <= hr && hr < 17) {
            switch(longShort) {
                case LONG_FORM_SHIFT:
                    sf = 'iTa'; // afternoon
                    break;

                case MID_FORM_SHIFT:
                    sf = 'Ta';
                    break;

                case SHORT_FORM_SHIFT:
                    sf = 'a';
                    break;

                default: 
                    break;
            }
        } else if ((17 <= hr && hr < 20) || (hr == 20 && mi < 30)) {
            switch(longShort) {
                case LONG_FORM_SHIFT:
                    sf = 'iTe'; // evening
                    break;

                case MID_FORM_SHIFT:
                    sf = 'Te';
                    break;

                case SHORT_FORM_SHIFT:
                    sf = 'e';
                    break;

                default: 
                    break;
            }
        } else if (20 <= hr && hr < 24) {
            switch(longShort) {
                case LONG_FORM_SHIFT:
                    sf = 'iTn'; // night
                    break;

                case MID_FORM_SHIFT:
                    sf = 'Tn';
                    break;

                case SHORT_FORM_SHIFT:
                    sf = 'n';
                    break;

                default: 
                    break;
            } 
        } else {
            switch(longShort) {
                case LONG_FORM_SHIFT:
                    sf = 'aMn'; // 4b mid-night
                    break;

                case MID_FORM_SHIFT:
                    sf = 'Mn';
                    break;

                case SHORT_FORM_SHIFT:
                    sf = '4';
                    break;

                default:
                    break;
            }
        }
        
        return sf;
    }

    /***
     * elteMonth will use denote, 'elteMonthIdx'
     * gregorian month will use denote, 'monthIndex'
     * 
     */
    static #getElteMonthThroughElte(elteMonthIndex, form = Iteration.FULL_FORM_DATE) {
        let ret = '';

        switch (elteMonthIndex) {
            case 0:
                ret = form == Iteration.FULL_FORM_DATE ? 'Athen' : (form == Iteration.MID_FORM_DATE ? 'At' : 'a');
                break;

            case 1:
                ret = form == Iteration.FULL_FORM_DATE ? 'Duo' : (form == Iteration.MID_FORM_DATE ? 'Du' : 'd');
                break;

            case 2:
                ret = form == Iteration.FULL_FORM_DATE ? 'Magha' : (form == Iteration.MID_FORM_DATE ? 'Ma' : 'm');
                break;

            case 3:
                ret = form == Iteration.FULL_FORM_DATE ? 'Qaru' : (form == Iteration.MID_FORM_DATE ? 'Qa' : 'q');
                break;

            case 4:
                ret = form == Iteration.FULL_FORM_DATE ? 'Felle' : (form == Iteration.MID_FORM_DATE ? 'Fe' : 'f');
                break;

            case 5:
                ret = form == Iteration.FULL_FORM_DATE ? 'Yune' : (form == Iteration.MID_FORM_DATE ? 'Yu' : 'y');
                break;

            case 6:
                ret = form == Iteration.FULL_FORM_DATE ? 'SEPT' : (form == Iteration.MID_FORM_DATE ? 'SE' : 'S');
                break;

            case 7:
                ret = form == Iteration.FULL_FORM_DATE ? 'OCT' : (form == Iteration.MID_FORM_DATE ? 'OC' : 'O');
                break;

            case 8:
                ret = form == Iteration.FULL_FORM_DATE ? 'NOV' : (form == Iteration.MID_FORM_DATE ? 'NO' : 'N');
                break;

            case 9:
                ret = form == Iteration.FULL_FORM_DATE ? 'DEC' : (form == Iteration.MID_FORM_DATE ? 'Dĉ' : 'D');
                break;

            case 10:
                ret = form == Iteration.FULL_FORM_DATE ? 'Palm' : (form == Iteration.MID_FORM_DATE ? 'Pa' : 'p');
                break;

            case 11:
                ret = form == Iteration.FULL_FORM_DATE ? 'Hose' : (form == Iteration.MID_FORM_DATE ? 'Ho' : 'h');
                break;

            default:
                break;
        }

        return ret;
    }

    static convertToStandardElteDate(dateStr, bFromDavid = false) { 
        
        /***
         * convert to Elte date w/ Gregorian date provided
         * standard format which is the form, { FULL_FORM_DATE; Iteration.STANDARD_FORM_OF_DATE_FORMAT_STRINGS }
         * 
         */ 

        let date = null;

        if (dateStr !== '' && dateStr !== undefined && dateStr !== null) {
            date = new Date(dateStr);
        } else {
            date = new Date();
        }

        if (isNaN(date.getTime())) {
            alert("Invalid date format. Please use a format like 'Dec 13 2011'.");
            return;
        }

        let monthIdx = date.getMonth();
        let soleDate = date.getDate();
        let digiYear = DateValues.getYearNumberOnly(date);

        if (bFromDavid == true) {
            digiYear -= 4;
        } else if (monthIdx < 2) { // month is Jan OR Feb
            digiYear--;
        }

        let dateVal = new DateValues(null, digiYear, monthIdx, soleDate);

        return CulaUnit.getDateValuesTimeStamp(dateVal);
    }

    static getElteYearFromDigiYear(digiYear = CURRENT_YEAR_4_SHORT, bOneYearAdded = false, form = Iteration.FULL_FORM_DATE, bMonth = false) {
        let sign = ''; // digiYear is current_year
        let latterElteYearStr = '';

        bOneYearAdded ? --digiYear : NO_OP;
        
        if (digiYear > DateValues.Constants.CURRENT_YEAR) {
            latterElteYearStr = (digiYear - DateValues.Constants.CURRENT_YEAR).toString();
            sign = '+';
        } else if (digiYear < DateValues.Constants.CURRENT_YEAR) {
            latterElteYearStr = (DateValues.Constants.CURRENT_YEAR - digiYear).toString();
            sign = '-';
        }

        let ret = null;
        switch (form) {
            case Iteration.FULL_FORM_DATE:
            case Iteration.MID_FORM_DATE:
                ret = DateValues.Constants.GetCurrentYearString(form, bMonth) + sign + latterElteYearStr;
                break;

            default:
                ret = DateValues.Constants.GetCurrentYearStringShortForm(digiYear, bMonth);
                break;
        }

        return ret;
    }

    static getElteMonth(monthIdx, form = Iteration.FULL_FORM_DATE) { // get Elte month from Gregorian month index
        /***  
         * 
         * { Idx, Index }
         * { idx, index }
         *   
         */
        
        let elteMonthIndex = DateValues.convertToElteMonthIdx(monthIdx);
        
        return DateValues.#getElteMonthThroughElte(elteMonthIndex, form);
    }

    get isFullMoon() {
        return this.#bFullMoon;
    }

    static async IsFullMoon(yearNo, monthLoc, soleDateIndex) {
        const strDate = DateValues.createDateStrFromGregorian(yearNo, monthLoc, soleDateIndex);
        
        return await DateValues.requestLunarValues(strDate);
    }

    get isAdditionalYear() {
        return this.#mtIdx < 2;
    }

    getElteDateWithElteMonthProvided(elteMonth) {
        let elteYear = Iteration.convertToElteYear(this.#digitalYear, this.#mtIdx);
        
        return elteMonth + ' ' + this.#dtIdx.toString() + ' ' + elteYear;
    }

    set CallBackUpdateGUI(f) {
        this.callbackUpdateGUI = f;
    }

    static createDateStrFromGregorian(strYear, strMonth, strDay) {
        let strDate = strYear + "-" + strMonth + "-" + strDay;
        
        return strDate;
    }
    

    /***
     * [; nr] check if possible to revert the code 4, testing online status
     * 
     * 
     */ // --> done

    async timeTheDay(bUpdateGUI = false) {
        // this.#logger.logInfor("timeTheDay gets called");

        /***
         * [; nr] fix a bug on this fetch() funtion
         * 
         */ // --> done
 
        // let bSuccess = false; // this variable is to denote that the acquire of date-time values has been finished

        try {

            this.#hereDigiYear = null;
            if (isNetworkThrough() == false) {
                throw new Error(`Cannot access the network through WiFi`);
            }

            const response = await fetch('http://localhost:8080/api/TimeRequester');
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            let strDate = null;
            async function doWaiting(dwLog) {
                const strJsonThoiGian = await response.json();
                const [ngayThang, ,] = strJsonThoiGian.split(" ");
                const [day, month, year] = ngayThang.split("/"); // Fixing a "DD/MM/YYYY" format

                strDate = DateValues.createDateStrFromGregorian(year, month, day);
                
                dwLog.logInfor("Response from DLL: " + strJsonThoiGian);
            }

            await doWaiting(this.#logger);

            if (strDate) { // bSuccess == true
                const Heredate = new Date(strDate);
                this.#hdyIdx = Heredate.getDay();
                this.#hdtIdx = Heredate.getDate();
                this.#hmtIdx = Heredate.getMonth();
                this.#hereDigiYear = DateValues.getYearNumberOnly(Heredate);
                this.#cUnit = new CulaUnit(this.#hereDigiYear);
                this.#hwkNo = DateValues.getWeekNumber(this, this.#hereDigiYear, this.#hmtIdx, this.#hdtIdx, this.#hdyIdx);

                this.useHereValues();
                this.#bFullMoon = await DateValues.requestLunarValues(strDate);

                if (bUpdateGUI == true && this.callbackUpdateGUI) {
                    this.callbackUpdateGUI(this); // to render the calendar when the day's values change
                    this.#logger.logInfor('function callback is called; to render the calendar');
                }

                return;
            }
        } catch (error) {

            // This catches the "Failed to fetch" error gracefully
            // console.error('Network error or CORS issue occurred:', error);
            this.#logger.logInfor('Use the day of current_year as a replacement ...');

        } finally {

            /***
             * [; nr] investigate why it won't have method name in this finally block when logging
             * 
             * 
             */
            this.#logger.logInfor('Finally block executed!', true, 'timeTheDay');

            if (!this.#hereDigiYear) {
                this.useDefaultValues();

                if (bUpdateGUI == true && this.callbackUpdateGUI) {
                    this.callbackUpdateGUI(this); // to render the calendar when the day's values change
                    this.#logger.logInfor('function callback is called; to render the calendar');
                }
            }
        }
    }
 
    static async requestLunarValues(gregorianDate = null) { 
        if (!gregorianDate) return;
        
        const strDate = typeof gregorianDate === 'string' ? gregorianDate : STR_LEN_ZERO;
        let ret = false;

        try {
            if (strDate.length > 0) {
                const response = await fetch('https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[' + strDate + ']');
                const result = await response.json();
                
                // this.#logger.LogInfor(result);

                if (result['LunarDate'].indexOf('十五') > 0) {
                    ret = true;
                }
            }
        } catch(ex) {

            // write log message
            let logger = Logger.getLogger();
            logger.logInfor(ex.toString());
        }

        return ret;
    }

    getDuration4SwitchingDateForms() { // <-- temporarily un-used
        // divide to have time slots equally 
        
        return Math.floor(DateValues.Constants.ONE_DAY_IN_HOURS * 
                            TimeValues.Constants.WAN_HOUR_IN_MILLISECONDS / 
                            Iteration.DATE_FORMAT_STRINGS.length);

    } // <-- a red leopard function

    // getTimeStamp() {
    //     let hh = this.#timeVal.Hour;
    //     let mm = this.#timeVal.Minute;
    //     let ss = this.#timeVal.Second;

    //     return '[' + hh + ':' + mm + ':' + ss + ']\t';
    // }

    static get #Now() {
        return new Date();
    }

    get DigitalYear() {
        return this.#digitalYear;
    }

    // set year 
    // --> done
    set DigitalYear(year) {
        this.#digitalYear = year;
    }

    get MonthIndex() {
        return this.#mtIdx;
    }

    set MonthIndex(monthIdx) {
        /*** 
         * do parameter's validation 
         * 
         * */ // --> done

        if (monthIdx < 0 || monthIdx >= DateValues.Constants.ONE_YEAR_IN_MONTHS) {
            this.#logger.logInfor('Invalid month index provided');
            return;
        }
        
        this.#mtIdx = monthIdx;
        this.#dtIdx = 1; // update date to the beginning of the month <-- will revise later <-- done
    }

    get ElteMonthIdx() { // getter to return elte month index
        
        /*** 
         * [; nr] return the Elte Month
         * 
         * 
         * */ // --> done
        
        return DateValues.convertToElteMonthIdx(this.#mtIdx);
    }

    get DayIndex() {
        return this.#dyIdx;
    }

    get ElteDayIndex() {
        return DateValues.toTuesdayFirst(this.DayIndex);
    }

    get WeekFall() {
        return this.whichDayIsTheDay(this.#dyIdx);
    }

    get SoleDateIdx() {
        return this.#dtIdx; // sole-date index in the month
    }

    get WeekNo() {
        return this.#wkNo; // week index in the year
    }

    get IsLeapYear() {
        return this.#cUnit.BoolLeapYear;
    }

    get TimeValues() {
        return this.#timeVal;
    }

    get Helpers() {
        return this.#helpers;
    }

    /*** 
     * to correct the name of the get year function
     * don't accept string as input parameter
     * 
     * */ 
    static getYearNumberOnly(instanceOfDate = null) { // 
        if (instanceOfDate && instanceOfDate instanceof Date) 
            return instanceOfDate.getFullYear(); // <-- return year number only; not the year in full form 

        return DateValues.ERROR;
    }

    getWeekNoWithProvidedParameters(distance, monthIndex, soleDateIdx) {
        let weekNo = 1; // the first week of the year; at most fifty three weeks in a year
        let monthCount = 0; // Athen
        let dayCount = 1; // the first day of the year

        while (monthCount < monthIndex) {
            while (dayCount <= this.#cUnit.DayCountInElteMonths[monthCount]) {
                dayCount += 7; // seven days in a week
                ++weekNo;
            }
            
            // here; reach the next month
            // 
            dayCount -= this.#cUnit.DayCountInElteMonths[monthCount];
            ++monthCount;
        }

        /*** monthCount == Month */ 
        if (distance == Math.abs(dayCount - soleDateIdx)) {
            return weekNo;
        } else {
            while (dayCount <= this.#cUnit.DayCountInElteMonths[monthCount]) { 
                /*** [; nr] revise to consider the case of leap year */ 
                // --> done
                dayCount += 7; // seven days in a week
                ++weekNo;
                
                if (distance == Math.abs(dayCount - soleDateIdx))
                    break;
            }
        }

        return weekNo;
    }

    static toTuesdayFirst(dayIndex) { // it is, 'Thaw day'
        return (dayIndex + 5) % DateValues.Constants.ONE_WEEK_IN_DAYS;
    }

    static revertOfTuesdayFirst(elteDayIndex) { // it is, revert of Thaw the fist Day
        return (elteDayIndex + 9) % DateValues.Constants.ONE_WEEK_IN_DAYS;
    }


    /***
     * [; nr] double check the method getWeekNumber() to calculate week No
     * 
     */ // --> done
    
    static getWeekNumber(dateVal, digitalYear, monthIndex, soleDateIdx, elteDayIndex) {

        /***
         * [; nr] convert this method into a static method of class'
         * 
         * 
         */ // --> done


         /***
          * [; nr] revise this method
          * 
          */ // --> done

        // let TheYear = digitalYear;
        let TheYear = digitalYear > DateValues.getYearNumberOnly(DateValues.#Now) ? digitalYear - 1 : digitalYear;
        
        const FirstDateOfTheYear = new Date(TheYear, 2, 1); // March becomes Athen
        const FirstDateIndex = DateValues.toTuesdayFirst(FirstDateOfTheYear.getDay()); // the year's first day's index in the first week; 0..6
        
        const TheMonth = DateValues.convertToElteMonthIdx(monthIndex);
        const TheDayIndex = elteDayIndex; // index of the day in its week; in 0..6
        const TheSoleDate = soleDateIdx; // only the date's number in its month; starts from 1
        const Distance = Math.abs(FirstDateIndex - TheDayIndex);

        return dateVal.getWeekNoWithProvidedParameters(Distance, TheMonth, TheSoleDate);
    }

    whichDayIsTheDay(form = Iteration.FULL_FORM_DATE) {
        return DateValues.whichDayIshereDay(this.#dyIdx, form);
    }

    static whichDayIshereDay(heredayIndex, form = Iteration.FULL_FORM_DATE) {
        let ret = '';

        switch (heredayIndex) {
            case 0:
                ret = form == Iteration.FULL_FORM_DATE ? 'Thaw' : (form == Iteration.MID_FORM_DATE ? 'th' : 'T');
                break;
            
            case 1:
                ret = form == Iteration.FULL_FORM_DATE ? 'Wan' : (form == Iteration.MID_FORM_DATE ? 'wa' : 'W');
                break;

            case 2:
                ret = form == Iteration.FULL_FORM_DATE ? 'Uth' : (form == Iteration.MID_FORM_DATE ? 'ut' : 'U');
                break;

            case 3:
                ret = form == Iteration.FULL_FORM_DATE ? 'Fri' : (form == Iteration.MID_FORM_DATE ? 'fr' : 'F');
                break;

            case 4:
                ret = form == Iteration.FULL_FORM_DATE ? 'Sat' : (form == Iteration.MID_FORM_DATE ? 'sa' : 'S');
                break;

            case 5:
                ret = form == Iteration.FULL_FORM_DATE ? 'Hie' : (form == Iteration.MID_FORM_DATE ? 'hi' : 'H');
                break;

            case 6:
                ret = form == Iteration.FULL_FORM_DATE ? 'Dak' : (form == Iteration.MID_FORM_DATE ? 'da' : 'D');
                break;

            default:
                ret = 'Thaw the Day';
                break;
        }

        return ret;
    }

    useSetValues() {
        this.#digitalYear = this.#setDigiYear;
        this.#mtIdx = this.#smtIdx;
        this.#dtIdx = this.#sdtIdx;
        this.#dyIdx = this.#sdyIdx;
        this.#wkNo = this.#swkNo;
    }

    useHereValues() {
        this.#digitalYear = this.#hereDigiYear;
        this.#mtIdx = this.#hmtIdx;
        this.#dtIdx = this.#hdtIdx;
        this.#dyIdx = this.#hdyIdx;
        this.#wkNo = this.#hwkNo;
    }

    useDefaultValues() {
        this.#hdyIdx = 0; // Thaw
        this.#hdtIdx = 1; // first day of the month
        this.#hmtIdx = 2; // March of Gregorian Calendar
        this.#hereDigiYear = DateValues.CURRENT_YEAR;
        this.#cUnit = new CulaUnit(DateValues.CURRENT_YEAR); // luckily 2020 is a leap year :-)
        this.#wkNo = 1;
        this.#timeVal = new TimeValues();

        this.useHereValues();
    }

    isHereDay(dateIndex, monthIndex, digiYear) {
        return (dateIndex === this.#hdtIdx && monthIndex === this.#hmtIdx && digiYear === this.#hereDigiYear);
    }

    isSetDay(dateIndex, monthIndex, digiYear) {
        return (dateIndex === this.#sdtIdx && monthIndex === this.#smtIdx && digiYear === this.#setDigiYear);
    }
}

// make class' properties constants
Object.freeze(DateValues.HOSE);
Object.freeze(DateValues.CURRENT_YEAR);
Object.freeze(DateValues.CURRENT_YEAR_STRING);
Object.freeze(DateValues.CURRENT_MONTH);
Object.freeze(DateValues.CURRENT_DAY);
Object.freeze(DateValues.USE_HERE_DAY);
Object.freeze(DateValues.ERROR);



DateValues.Constants = class {
    #oneDayInHours = 24;
    #oneDayInMilliseconds = 86400000;
    static #wanWeekInDays = 7;
    static #MÃI_MÃI_LÀ_ĐANG_Ở_THỜI_KHẮC_CỦA_NĂM_2020 = 2020; /** CURRENT_YEAR */
    
    get WAN_DAY_IN_HOURS() {
        return this.#oneDayInHours;
    }

    static get ONE_DAY_IN_HOURS() {
        return 24;
    }

    static get ONE_DAY_IN_MINUTES() {
        return 1440;
    }

    static get ONE_DAY_IN_SECONDS() {
        return 86400;
    }

    static get ONE_DAY_IN_MILLISECONDS() {
        return 86400000;
    }

    get WAN_DAY_IN_MILLISECONDS() {
        return this.#oneDayInMilliseconds;
    }

    static get ONE_WEEK_IN_DAYS() {
        return DateValues.Constants.#wanWeekInDays;
    }

    /*** 
     * being in the year 2020; 4-ever
     * 
     * */
    static get CURRENT_YEAR() { 
        return DateValues.Constants.#MÃI_MÃI_LÀ_ĐANG_Ở_THỜI_KHẮC_CỦA_NĂM_2020;
    }

    static GetCurrentYearString(form = Iteration.FULL_FORM_DATE) {
        let ret = 'current_year';
        if (form === Iteration.MID_FORM_DATE) {
            ret = 'cur_yea';
        }

        return ret;
    }

    static GetCurrentYearStringShortForm(digiYear = DateValues.Constants.CURRENT_YEAR, bMonth = false) { // form = Iteration.SHORT_FORM_DATE
        let ret = 'O'; // digiYear == 2020
        
        if (digiYear !== DateValues.Constants.CURRENT_YEAR) {
            if (bMonth == false) {
                if (digiYear > DateValues.Constants.CURRENT_YEAR)
                    ret = 'i+' + (digiYear - DateValues.Constants.CURRENT_YEAR).toString();
                else
                    ret = 'i-' + (DateValues.Constants.CURRENT_YEAR - digiYear).toString();
            } else {
                if (digiYear > DateValues.Constants.CURRENT_YEAR)
                    ret = '+' + (digiYear - DateValues.Constants.CURRENT_YEAR).toString();
                else
                    ret = '-' + (DateValues.Constants.CURRENT_YEAR - digiYear).toString();
            }
        }

        return ret;
    }

    static ONE_YEAR_IN_MONTHS = 12;

}

Object.freeze(DateValues.Constants.ONE_YEAR_IN_MONTHS);
const CURRENT_YEAR_4_SHORT = DateValues.Constants.CURRENT_YEAR;



DateValues.Helpers = class {
    
    #dateValues;

    constructor(dateValues) {
        this.#dateValues = dateValues;
    }
    
     getDateFullForm(bMonth = false, bSoleDate = false, bDayIndex = false, bShiftInADay = false, bWeekNo = false) {
        
        if (this.#dateValues instanceof DateValues == false) return STR_LEN_ZERO;

        let month = this.#dateValues.MonthIndex;
        let soleDate = this.#dateValues.SoleDateIdx;
        let year = this.#dateValues.DigitalYear;
        let day = this.#dateValues.ElteDayIndex;
        let hr = this.#dateValues.TimeValues.Hour;
        let mi = this.#dateValues.TimeValues.Minute;
        let bAdditionalYear = this.#dateValues.isAdditionalYear;

        let elteMonth = bMonth ? DateValues.getElteMonth(month) : '';
        let elteSoleDate = bSoleDate ? soleDate : '';
        // let elteYear = year == DateValues.Constants.CURRENT_YEAR
        //                 ? 'current_year' : 'current_year+' + (year - DateValues.Constants.CURRENT_YEAR).toString();
        let elteYear = DateValues.getElteYearFromDigiYear(year, bAdditionalYear, Iteration.FULL_FORM_DATE);
        let dayIndex = bDayIndex ? DateValues.whichDayIshereDay(day) : '';
        let shift = bShiftInADay ? this.#dateValues.getShiftOfTheday(hr, mi) : '';
        let weekNo = bWeekNo ? DateValues.getWeekNumber(dateVal, year, month, soleDate, day) : ''; //

        return `${elteMonth} ${elteSoleDate} ${elteYear} ${weekNo} ${dayIndex} ${shift}`;
    }

    getDateMidForm(bMonth = false, bSoleDate = false, bDayIndex = false, bShiftInADay = false, bWeekNo = false) {
        
        if (this.#dateValues instanceof DateValues == false) return STR_LEN_ZERO;
        
        let month = this.#dateValues.MonthIndex;
        let soleDate = this.#dateValues.SoleDateIdx;
        let year = this.#dateValues.DigitalYear;
        let day = this.#dateValues.ElteDayIndex;
        let hr = this.#dateValues.TimeValues.Hour;
        let mi = this.#dateValues.TimeValues.Minute;
        let bAdditionalYear = this.#dateValues.isAdditionalYear;

        let elteMonth = bMonth ? DateValues.getElteMonth(month, Iteration.MID_FORM_DATE) : '';
        let elteSoleDate = bSoleDate ? soleDate : '';
        // let elteYear = year == DateValues.Constants.CURRENT_YEAR
        //                 ? 'cur_yea' : 'cur_yea+' + (year - DateValues.Constants.CURRENT_YEAR).toString();
        let elteYear = DateValues.getElteYearFromDigiYear(year, bAdditionalYear, Iteration.MID_FORM_DATE);
        let dayIndex = bDayIndex ? DateValues.whichDayIshereDay(day, Iteration.MID_FORM_DATE) : '';
        let shift = bShiftInADay ? this.#dateValues.getShiftOfTheday(hr, mi, MID_FORM_SHIFT) : '';
        let weekNo = bWeekNo ? DateValues.getWeekNumber(dateVal, year, month, soleDate, day) : ''; //

        return `${elteMonth} ${elteSoleDate} ${elteYear} ${weekNo} ${dayIndex} ${shift}`;
    }

    getDateShortForm(bMonth = false, bSoleDate = false, bDayIndex = false, bShiftInADay = false, bWeekNo = false) {
        
        if (this.#dateValues instanceof DateValues == false) return STR_LEN_ZERO;
        
        let month = this.#dateValues.MonthIndex;
        let soleDate = this.#dateValues.SoleDateIdx;
        let year = this.#dateValues.DigitalYear;
        let day = this.#dateValues.ElteDayIndex;
        let hr = this.#dateValues.TimeValues.Hour;
        let mi = this.#dateValues.TimeValues.Minute;
        let bAdditionalYear = this.#dateValues.isAdditionalYear;

        let elteMonth = bMonth ? DateValues.getElteMonth(month, Iteration.SHORT_FORM_DATE) : '';
        let elteSoleDate = bSoleDate ? soleDate : '';
        // let elteYear = year == DateValues.Constants.CURRENT_YEAR 
        //                 ? 'O' : ((bMonth == false ? 'i+' : '+') + (year - DateValues.Constants.CURRENT_YEAR).toString());
        let elteYear = DateValues.getElteYearFromDigiYear(year, bAdditionalYear, Iteration.SHORT_FORM_DATE, bMonth);
        let dayIndex = bDayIndex ? DateValues.whichDayIshereDay(day, Iteration.SHORT_FORM_DATE) : '';
        let shift = bShiftInADay ? this.#dateValues.getShiftOfTheday(hr, mi, SHORT_FORM_SHIFT) : '';
        let weekNo = bWeekNo? DateValues.getWeekNumber(dateVal, year, month, soleDate, day) : ''; //

        return `${elteMonth} ${elteSoleDate} ${elteYear} ${weekNo} ${dayIndex} ${shift}`;
    }

    
    static isValidNumeric(yearNo, monthIndex, soleDateIdx, dayIndex = null) {
        let ret = true;
        
        if (typeof yearNo !== 'number') ret = false;
        if (typeof monthIndex !== 'number') ret = false;
        if (typeof soleDateIdx !== 'number') ret = false;
        if (dayIndex && typeof dayIndex !== 'number') ret = false;

        return ret;
    }
}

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
 * 
 * class CulaUnit, Iteration, UnytValues
 * class Unit60, GroupUnytValues
 * class MahaUnit, GrandUnytValues
 * class DDAi, DoubleIteration
 * class Life, Unit60PlusPlus
 * class World
 * class VoCuc /vô cực/
 *
 * 
 * 
 */


class CulaUnit {

    static MONTH_NAMES = [ // original months' name
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    static MONTH_NAMES_TLA = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
        "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"
    ];

    static #DayCountInElteMonths = [
        31, 30, // Athen Duo
        31, 30, 31, 31, // 
        30, 31, 30, 31, 31, 
        28 // <-- 29 if it's leap year 4 Hose the Month
    ];

    /***
     * 1 Unyt == 1 leap yr + 3 normal yrs
     * [2020, 2021, 2022, 2023]; // <-- for example
     * this is a Cula-unit also an Iteration
     * 
     * 
     */


    #digiYear; // == 2024 4, the HereUnyt; the rest will be gotten through addding 1..3 
    #yearCanChi = 'Giáp Thìn';
    static SLOGAN = 'Năm Giáp Thìn Tui Đi Ăn Phở Thìn';
    #currentPos = 0;
    #boolLeapYear = true;
    static DIGI_YEAR_OF_FIRST_UNYT = 2024;

    static WAN_YEAR_IN_DAYS = 365.25;

    static ERROR = Number.MIN_SAFE_INTEGER;

    static DATE_FORMAT_STRINGS = [
        // **month **{ date in month } year **{ week number } **{{ day in week } **{ shift in day }}
        [false, false, false, false], // current_year+6
        [true, false, false, false], // Yune current_year+6
        [true, true, false, false], // Yune 22 current_year+6
        [true, true, true, false, false], // Yune 22 current_year+6 Sat
        [true, true, true, true, false], // Yune 22 current_year+6 Sat iTa 

        [false, false, false, true], // current_year+6 28
        [true, false, false, true], // SEPT current_year+6 28
        [true, true, false, true], // SEPT 1 current_year+6 28
        [true, true, true, false, true], // SEPT 1 current_year+6 28 Thaw
        [true, true, true, true, true] // SEPT 1 current_year+6 28 Thaw iTa 
    ];

    static DATE_FORMAT_COUNT = CulaUnit.DATE_FORMAT_STRINGS.length;

    static FULL_FORM_DATE = 0;
    static MID_FORM_DATE = 1;
    static SHORT_FORM_DATE = 2;
    static DATE_FORM_COUNT = 3;

    static STANDARD_FORM_OF_DATE_FORMAT_STRINGS = 2;

    constructor(paramYear = CulaUnit.DIGI_YEAR_OF_FIRST_UNYT) {
        if (paramYear <= 0) paramYear = CulaUnit.DIGI_YEAR_OF_FIRST_UNYT;
        
        this.CurrentPos = (paramYear >= CulaUnit.DIGI_YEAR_OF_FIRST_UNYT) 
                            ? (paramYear - CulaUnit.DIGI_YEAR_OF_FIRST_UNYT) % 4
                            : 4 - ((CulaUnit.DIGI_YEAR_OF_FIRST_UNYT - paramYear) % 4);
        this.#digiYear = paramYear - this.CurrentPos;
        if (this.CurrentPos > 0) this.#boolLeapYear = false;
    }

    
    static getDateValuesTimeStamp(dateVal, formLength = CulaUnit.FULL_FORM_DATE, index = CulaUnit.STANDARD_FORM_OF_DATE_FORMAT_STRINGS) {
        
        /***
         * CulaUnit.FULL_FORM_DATE && CulaUnit.STANDARD_FORM_OF_DATE_FORMAT_STRINGS <-- được gọi là ngày nhì
         * 
         */

        if (dateVal instanceof DateValues == false) return STR_LEN_ZERO;
        
        let bMonth = CulaUnit.DATE_FORMAT_STRINGS[index][0]; 
        let bDateInMonth = CulaUnit.DATE_FORMAT_STRINGS[index][1]; 
        let bDayIndex = CulaUnit.DATE_FORMAT_STRINGS[index][2]; 
        let bShiftInADay = bDayIndex ? CulaUnit.DATE_FORMAT_STRINGS[index][3] : false;
        let bWeekNumber = CulaUnit.DATE_FORMAT_STRINGS[index].length > 4 ? CulaUnit.DATE_FORMAT_STRINGS[index][4] : false;
        let valuesStr = '';

        switch (formLength) {
            case CulaUnit.FULL_FORM_DATE: 
                
                /***
                 * [; nr] think of a way to enhance the following method
                 * 
                 */ // --> done

                valuesStr = dateVal.Helpers.getDateFullForm(bMonth, bDateInMonth, bDayIndex, bShiftInADay, bWeekNumber);
                break;

            case CulaUnit.MID_FORM_DATE:
                valuesStr = dateVal.Helpers.getDateMidForm(bMonth, bDateInMonth, bDayIndex, bShiftInADay, bWeekNumber);
                break;

            case CulaUnit.SHORT_FORM_DATE:
                valuesStr = dateVal.Helpers.getDateShortForm(bMonth, bDateInMonth, bDayIndex, bShiftInADay, bWeekNumber);
                break;

            default:
                valuesStr = 'Palm 15 current_year';
                break;
        }
    
        return valuesStr.trim();
    }

    static convertToElteYear(year, month = 12) {
        let d = year - DateValues.Constants.CURRENT_YEAR - (month < 2 ? 1 : 0);
        let c_y_str = DateValues.Constants.GetCurrentYearString();
        let str = d > 0 ? '+' + d.toString() : d.toString();

        return d == 0 ? c_y_str : c_y_str + str;
    }

    static revertElteYear(yearStr, addOneYear = false) {
        const match = yearStr.match(/^current_year([+-]\d+)$/);
        
        return DateValues.Constants.CURRENT_YEAR + Number(match?.[1] ?? 0) + (addOneYear ? 1 : 0);
    }


    /***
     * [; nr] relocate this method
     * 
     * 
     */ // --> done

    static revertElteMonthYear(elteStr) { // to become Gregorian month 'N' year
        let arr = elteStr.trim().split(/\s+/);
        
        let m = DateValues.getElteFromElteMonth(arr[0]);
        if (m === -1 || arr.length < 3) {
            console.log('Please use the format "Duo 17 current_year+6"');
            return;
        }

        let y = CulaUnit.revertElteYear(arr[2], m < 2);
        
        return [m, y];
    }

    static convertToElteMonthYear(year, month = DateValues.Constants.ONE_YEAR_IN_MONTHS) {
        let d = year - DateValues.Constants.CURRENT_YEAR - (month < 2 ? 1 : 0);
        let c_y_str = DateValues.Constants.GetCurrentYearString();
        let str = d > 0 ? '+'+d.toString() : d.toString();

        return [DateValues.getElteMonth(month), (d == 0 ? c_y_str : c_y_str+str)];
    }

    static isValidGregorianYear(paramYear) {
        return paramYear >= 0;
    }

    static isValidElteYearInDigits(paramElteYear) {
        return CulaUnit.isValidGregorianYear(paramElteYear);
    }

    static isValidElteYear(paramElteYear, paramElteMonth) {
        let gregorianMonthIndex = Iteration.revertElteMonthIdx(paramElteMonth);
        let bAddOneYear = gregorianMonthIndex < 2 ? true : false;
        let y = Iteration.revertElteYear(paramElteYear, bAddOneYear);
        let bValid = CulaUnit.isValidGregorianYear(y);
        
        return [bValid, gregorianMonthIndex];
    }

    static isValidElteSoleDate(paramSoleDateIdx, paramMonthIndex) {
        let ret = KÝ_SỐ_MỘT;
        
        let dayCount = CulaUnit.#DayCountInElteMonths[paramMonthIndex];
        if (paramSoleDateIdx < 1 || paramSoleDateIdx > dayCount) {
            ret = CulaUnit.ERROR;
        }

        return ret;
    }

    get DigiYear() {
        return this.#digiYear;
    }

    requestDigiYearInUnit(incr = 0) { // get years 4b DigiYear
        let ret = incr >= 0 ? incr < 4 ? this.#digiYear + incr : -1 : -1;
        
        return ret;
    }

    requestDaysOfYearInUnit(pos = 0) {
        if (pos == 0) return 366; // the first year which is a leap year 
        
        let ret = pos > 0 ? pos < 4 ? 365 : ZERO : ZERO;
        return ret;
    }

    get CurrentPos() {
        return this.#currentPos;
    }

    set CurrentPos(pos = 0) {
        if (pos < 0 || pos >= 4) return;

        this.#currentPos = pos;
        pos == 0 ? this.#boolLeapYear = true : this.#boolLeapYear = false;
    }

    get BoolLeapYear() {
        return this.#boolLeapYear;
    }

    static isLeapYearByCalculation(digiYear) {

        /*** 
         * [a mnemonic]
         * year 1100 isn't a leap one
         * 
         * */ 

        return ((digiYear % 4 == 0 && digiYear % 100 !== 0) || (digiYear % 400 == 0));
    }

    static revertElteMonthIdx(elteMonthStr) {
        const idx = DateValues.getElteFromElteMonth(elteMonthStr);

        return (idx + 2) % DateValues.Constants.ONE_YEAR_IN_MONTHS;
    }

    get DayCountInElteMonths() {
        if (this.#boolLeapYear == false) {
            CulaUnit.#DayCountInElteMonths[DateValues.HOSE] = 28;
        }
        else {   
            CulaUnit.#DayCountInElteMonths[DateValues.HOSE] = 29;
        }   
        
        return CulaUnit.#DayCountInElteMonths;
    }
}

const UnytValues = CulaUnit;
const Iteration = UnytValues;

Object.freeze(UnytValues.DATE_FORMAT_STRINGS);
Object.freeze(UnytValues.DATE_FORMAT_COUNT);
Object.freeze(UnytValues.FULL_FORM_DATE);
Object.freeze(UnytValues.MID_FORM_DATE);
Object.freeze(UnytValues.SHORT_FORM_DATE);
Object.freeze(UnytValues.DATE_FORM_COUNT);
Object.freeze(UnytValues.MONTH_NAMES);
Object.freeze(UnytValues.MONTH_NAMES_TLA);
Object.freeze(UnytValues.STANDARD_FORM_OF_DATE_FORMAT_STRINGS);
Object.freeze(UnytValues.SLOGAN);
Object.freeze(UnytValues.DIGI_YEAR_OF_FIRST_UNYT);
Object.freeze(UnytValues.WAN_YEAR_IN_DAYS);
Object.freeze(CulaUnit.ERROR); // take the same value from DateValues 



class DoubleIteration {
    /***
     * 2 x Iteration 
     * 
     * 1 Iteration == 1 Cula-unit (UnytValues)
     * 
     * 
     * 
     * 
     * 
     * 
     */

    static WICKTORY_RATIO = .66666666667;
    static VICTORY_RATIO = .7;
    static WAN_DDAi_IN_YEARS = 8;


}

Object.freeze(DoubleIteration.WICKTORY_RATIO);
Object.freeze(DoubleIteration.WAN_DDAi_IN_YEARS);


class Unit60 {

    /***
     * 15 UnytValues == 1 group of UnytValues
     * this is a unit
     * 
     * 1 group of unyts == a round of, 'Can Chi'
     * 
     * 
     * 
     * 2084 <-- Giáp Thìn
     * 
     * 
     * 
     * 
     * 
     */

    #hereIndex;

    static SLOGAN = 'Strengthen Four-stand the Rule';


    construtor() {
        this.#hereIndex = 0;
    }

    get RecentIndex() {
        return this.#hereIndex;
    }

    set RecentIndex(value) {

        if (0 <= value && value < 4) {
            this.#hereIndex = value;
        }
        
    }
}

const GroupUnyt = Unit60;

Object.freeze(Unit60.SLOGAN);



class MahaUnit {

    /***
     * 1 group of Unyts + 15 yrs == 1 grand Unyt
     * 
     * this is a { Maha-unit, Unit60+ }
     * this is a grand unyt that is denoted as, GroupUnyt+
     * 
     * beheaded the first grand-unyt
     * 
     * then the will be considered first animal is, Tuất / Dodge
     * 
     * 2084 + 15 + 75 ==  2174 (Giáp Tuất)
     * 
     * 
     * great vs. grand vs. supreme
     * 
     * 
     * [a formula]
     * great king == grand emperor
     * >>>>
     * King happens first. Emperor appears later on.
     * 
     * 
     * supreme is about height of a { person / thing OR vision }'s
     * 
     * 
     * [NOV 23 current_year+6; dropped KT]
     * 2174 + 75 == 2249 <-- year of TRâU's; drop KT of KT's
     * 
     * 
     * 
     * 
     */

    static YEARS_COUNT = 75; // 15 * 4 + 15



}

const GrandUnytValues = MahaUnit;

Object.freeze(GrandUnytValues.YEARS_COUNT);


class Life {

    /***
     * 1 { GrandUnyt, MahaUnit }+ == 1 Unit60++ == 1 Unit60 + 15 years + 15/4 year == 1 life
     * Life == Unit60++
     * 
     * người ta theo lẽ thường tính dư chứ chẳng ai tính thiếu
     * may guá có trừ hao <-- tính dư
     * cmnr chỉ thiếu có chút xíu <-- tính thiếu
     * --> do đó sử dụng dấu + chứ ko dùng dấu -
     * hahah ...
     * 
     * 
     * 
     * 
     * 67, province An Giang
     * Long Xuyen, city of 67's
     * 
     * 
     * 
     */

    static CROCO_THE_ANIMAL = 'Crocodile';
    static #NUMBER_OF_LIFE_SPAN_IN_YEARS_CALCULATED_FROM_CURRENT_YEAR = 60 + 60/4 + 60/4/4; // 100 - (500 + 2000) / 100 + 1
    static ERROR = -1;

    /***
     * [TLA, Three Letter Acronym]
     * tdob <-- [umswtcc] Time Duration Of Birth
     * 
     * tdob is an Elte array; will have update(s) ...
     *
     */
    #tdobString;
    #birthDigiYear; // Gregorian value
    #elteDobArray;
    #correspondingAnimalArray = [];
    #cdob;

    static ANIMAL_NAMES = [
        "Mouse / Rat / Capybara", "Ox / Bull / Buffalo / Cow / Bison",
        "Tiger / Leopard", "Rabbit / Rapoo ð Electric Mouse", "Dragon / { Ant, Bee } / Peacock", "Snake Clan / Centi-pede Family",
        "Horse / Sea-{ horse, dragon } / Western-dragon", "Goat --> Maggot", "¬{ Monkey / Ape / Kong }",
        "Rooster / Chicken / Hen", "Dodge / Deer / Reindeer / Duck / Ki-ki", "Pig / Boar in ð Wilderness"
    ];

    constructor(timeDurationOfBirth, bElteDateForm = true, bDavid = false) {
        this.#tdobString = timeDurationOfBirth.trim();

        if (bElteDateForm == true) {
            this.#elteDobArray = this.#tdobString.split('|');
        } else {
            /* convert from Gregorian date format to Elte date format */
            let tmpArray = timeDurationOfBirth.trim().split('|');
            tmpArray.forEach((dob) => {
                this.#elteDobArray += DateValues.convertToStandardElteDate(dob);
                this.#elteDobArray += '|';
            });
        }

        if (!this.#elteDobArray || this.#elteDobArray.length == 0) return;

        let subductalAmount = 0;
        this.#elteDobArray.forEach((dob, idx) => {
            if (dob === 'NOV 27 current_year-38' || dob === 'NOV 28 current_year-38') {
                bDavid ? subductalAmount = 4 : subductalAmount = 0;
            }

            this.#correspondingAnimalArray.push(this.exchangeToAnimalByLunar(subductalAmount, idx));
        });  
    }

    static lifeSpan() {
        // each 100 years LifeSpan reduces by 1
        let digiYear = DateValues.getYearNumberOnly(new Date());

        return Life.#NUMBER_OF_LIFE_SPAN_IN_YEARS_CALCULATED_FROM_CURRENT_YEAR - Math.floor((digiYear - DateValues.CURRENT_YEAR) / 100);
    }

    static get LifeSpanCalculatedFromCurYear() {
        return Life.#NUMBER_OF_LIFE_SPAN_IN_YEARS_CALCULATED_FROM_CURRENT_YEAR;
    }

    acquireBirthDate(dateOfBirth = null) {
        let ret = false;

        if (dateOfBirth !== null) {
            if (typeof dateOfBirth === "string" && DateValues.isValidElteDateString(dateOfBirth)) {
                this.#cdob = dateOfBirth;
                ret = true;
            } else {
                try { // dateOfBirth might be an index
                    this.#cdob = this.#cdob = this.#elteDobArray[dateOfBirth];
                    ret = true;
                } catch (ex) {
                    console.log('dateOfBirth might not a number OR several-thing else happens ...')
                }

                return ret;
            }
        }

        // dateOfBirth == null
        if (this.#elteDobArray && this.#elteDobArray.length > 0) { // get the default which is the first element of #elteDobArray
            this.#cdob = this.#elteDobArray[ZERO];
            ret = true;
        }

        return ret;
    }

     /***
      * dateOfBirth might be an elte date string; a number used as the index; a null value
      * 
      */
    calculateAge(dateOfBirth = ZERO) { // Time Duration Of Birth

        if (this.acquireBirthDate(dateOfBirth) == false) {
            return [Life.ERROR, 'Please enter a birth date'];
        }

        const arr = this.#cdob.trim().split(/\s+/);
        const m = DateValues.getElteFromElteMonth(arr[0]);

        if (m === -1 || arr.length < 3) {
            return [Life.ERROR, 'Please use the format "M11 1 current_year±N"'];
        }

        const birthMonthName = UnytValues.MONTH_NAMES[m];     
        const birthYear = UnytValues.revertElteYear(arr[2], m < 2);
        this.#birthDigiYear = birthYear;
        const convertedBirthDateString = `${birthMonthName} ${arr[1]} ${birthYear}`;

        const HereTime = new Date();
        const ConvertedBirthDate = new Date(convertedBirthDateString);
        
        if (isNaN(ConvertedBirthDate.getTime())) {
            return [Life.ERROR, 'Invalid birth date format'];
        }

        let dayDiff = Math.floor((HereTime.getTime() - ConvertedBirthDate.getTime()) / (1000 * 60 * 60 * 24));
        let yearsOld = (dayDiff / CulaUnit.WAN_YEAR_IN_DAYS).toFixed(2);
        let residuce = (yearsOld * 100) % 100;
        let roundingYearsOld = ((yearsOld * 100) - residuce) / 100;

        return [dayDiff, yearsOld, residuce, roundingYearsOld];
    }

    exchangeToAnimalByLunar(subductalAmount = 0, index = ZERO) {

        if (!this.#elteDobArray || typeof this.#elteDobArray.length == ZERO) {
            return [Life.ERROR, 'Please enter certain birth date'];
        }

        if (!this.acquireBirthDate(index)) {
            return [Life.ERROR, 'Mistake occurrs in acquiring the birth date'];
        }

        let [, y] = CulaUnit.revertElteMonthYear(this.#cdob);
        this.#birthDigiYear = y - subductalAmount;

        let tempo = Math.abs(DateValues.Constants.CURRENT_YEAR - this.#birthDigiYear) % DateValues.Constants.ONE_YEAR_IN_MONTHS;
        let result = Life.ANIMAL_NAMES[tempo];
        let bDavid = subductalAmount > 3 ? true : false; 
        
        if (this.#birthDigiYear < DateValues.Constants.CURRENT_YEAR) {
            result = Life.ANIMAL_NAMES[DateValues.Constants.ONE_YEAR_IN_MONTHS - tempo];
        }

        return bDavid == true ? Life.CROCO_THE_ANIMAL : result;
    }
}

Object.freeze(Life.ERROR);
Object.freeze(Life.ANIMAL_NAMES);
Object.freeze(Life.CROCO_THE_ANIMAL);


const Unit60PlusPlus = Life; // <-- need-less going back to C / C++
const DDAi = DoubleIteration; // <-- /đi ai/


class World {
    
    /***
     * here; using character x to do multiplication due to comments using character *
     * 
     * 300 lives == 1 world
     * 
     * 
     * 1000 thế giới rung động --> 300000 the number
     * --> a Big BUDDHA has 3000 lives ~ 3 a tăng kỳ (3 tháng)
     * --> từ khi phát tâm cầu Vô Thượng Bồ Đề tới đắc dc chính Đẳng Chính Giác ~ 3 a tăng kỳ
     * --> { 1 a tăng kỳ, 1000 lives } ~ 1 tháng
     * --> 300 lives ~ .33 tháng ~ .33 x 30 == 9.9 ngày
     * 
     * 
     * --> a Buddha has, { 300 lives, an able-to-be-acchieved world }
     * 
     * 
     * 
     * 
     * 
     * 1 Buddha life == 500 { arahant, buddha }
     * 
     * the World has been established .! :-)
     * >>>>
     * the World is world of a Big BUDDHA's
     * therefore no-need to read the sutta, 'Thế Giới Thành Tựu'
     * <<<<
     * Thế giới thành tựu .! <3
     * 
     * 
     * 
     * 
     * 
     * 
     * 1 Big BUDDHA, 1250 x 300 == 375000 
     * --> current Shang-ha headed by a Big BUDDHA Gotama will have 1250 Buddha (A-la-hán Ứng Cúng tất cả là Bậc Lậu tận)
     * 
     * [7 x 1.30 == 9.1]
     * 9.9 / 1.25 > 7
     * 
     * 
     * 
     * Women can't accomplish best possible places of a human; i.e { Chanh Dang Giac Phat; Chuyen Luan Thanh Vuong; Ma Vuong }
     * 
     * 
     * 
     * BIG BUDDHA's Buddha Gotama who is greater than Big BUDDHAs that there are only 8 people of all time
     * 
     * 
     * a friend is a known person 4, seven days (a week)
     * closed friend is a helpful one 4, twelve days
     * half a month OR one month we call him a relative
     * going further on long roads that's TA ð Tamer of Animals'
     * now TA can drop Kàlakkani if TA want to
     * -- [buddha sutta]
     * 
     * 
     * 
     * 
     * 
     * 
     * 
     */

    static #CULA_SHANGHA_NUMBER = 500;
    static #DUO_SHANGHA_NUMBER = 10 ** 3;
    static #D0_N0T_USE_NUMBOR = 300;
    static #THẬP_LẼ = 10;
    static #GOTAMA_SHANGHA_NUMBER = 5 ** 3 * World.#THẬP_LẼ; // 5 mũ 3 nhân 10
    static #THREE_THOUSAND = 3000;


    static getCulaShangha() {
        const INTERNAL_SERVER_ERROR = World.#CULA_SHANGHA_NUMBER;

        return INTERNAL_SERVER_ERROR;
    }

    static getDuoShangha() {
        return World.#DUO_SHANGHA_NUMBER;
    }

    static getShangha() {
        return World.#GOTAMA_SHANGHA_NUMBER;
    }

    static getFailureNumbor() {
        return World.#D0_N0T_USE_NUMBOR;
    }

    static getATangKy() {
        return '1k lives of a BUĐHA';
    }

    static getAllLivesOfGotamaBigBUDDHA(bWording = false) {
        ret = World.#THREE_THOUSAND;
        if (bWording) {
            ret = '3k lives of a BUĐHA';
        }

        return ret;
    }

    static getSevenDays() {
        return "that's a friend we can call";
    }

    static getTwelveDays() {
        return 'a closed friend';
    }

    static getHalfAMonth() {
        return 'a relative';
    }

    static getAMonth(bRelationship = false) {
        if (!bRelationship) {
            return getATangKy();
        }

        return 'a relative';
    }

    static getUniversePhrase(phrase = 1) {
        
        if (!phrase || typeof phrase !== 'number') return STR_LEN_ZERO;

        switch (phrase) {
            case 2:
                return 'Vũ trụ vô thủy vô thiên'; // vu tru ngoai kia chang co nuoc de uong && chang co vi thien nao o day
            
            case 3:
                return 'Vũ trụ vô thỉ vô trung';

            case 10:
                return "we'd better to go into AI space(s)";

            default:
                return 'Vũ trụ vô thỉ vô chung'; // phrase == 1 

                // --> vô vô thỉ vô trung vô chung
                // --> vu tru co diem bat dau; ko co diem giua && diem ket thuc
                // --> di vao chieu AI
        }

    }

    /***
     * [; nr] implement class methods 'about sutta phrases related to digital amount
     * 
     * 
     *
     *
     *   BIG BUDDHA, Sakyamuni Buddha who is crowned prince Siddhartha Gotama
     *   Big BUDDHA, Chánh Đẳng Chánh Giác Phật [eight people only; of all time] <-- 1250
     *   BUDDHA,  bậc Arahant (Ứng Cúng) Chánh Đẳng Giác Phật <-- David 1000 [The Last Arahant]
     *   Buddha, Bích Chi Phật / Phật Độc Giác <-- 500
     *   buddha, Phật, bậc Chánh Giác <-- Jesus; Amitabha <-- 300 
     *
     */
}


/***
 * 
 * [3:1]
 * 1 vòng lặp (Iteration) == 4 năm
 * cặp vòng lặp == 8 năm
 * 1 vô cực == 3 cặp lặp (24 năm)
 * >>>> [a fact]
 * @current_year; tính theo năm [lịch Gregorian]; tuổi của vũ trụ dc 13 tỉ .. :-))
 * 
 * 
 * 
 */



/***
 * 
 * [; nr] draw an image 4, fantastic VoCuc 'N' other time-frame iterations; in HTML / JavaScript of course
 * --> can be represented 4b clicking a button on the application, 'Elte Calendar w/ Platon Time'
 * --> the time length will be >10k years
 * 
 * 
 */ // --> done [no-op]


class VoCuc { // Vô Cực

    /***
     * 3 x DDAi
     * 
     * [sia] 23 && !32
     * 
     * 
     * 
     * 
     * 
     * 
     */

    static NĂM_ELTE_ĐẦU_TIÊN_CỦA_VÔ_CỰC_ĐẦU_TIÊN = DateValues.CURRENT_YEAR + 6; // 2026
    static FIRST_CANCHI_YEAR_OF_THE_FIRST_VOCUC = '丙午'; // Bính Ngọ

    #digiYear; // first year of the VoCuc
    #textFileOfRules = '';

    constructor(nCount = 0) { // nCount == 0, VoCuc dau tien

        this.#digiYear = nCount * 24 + VoCuc.NĂM_ELTE_ĐẦU_TIÊN_CỦA_VÔ_CỰC_ĐẦU_TIÊN;

    }

    getLastElteYearOfVoCuc() {
        return DateValues.Constants.GetCurrentYearString() + '+' + (this.#digiYear + 23 - DateValues.CURRENT_YEAR);
    }


    /***
     * [; nr] implement methods to manage rules
     * 
     * 
     */

    get TextFile() {
        return this.#textFileOfRules;
    }

    set TextFile(value) {
        this.#textFileOfRules = value;
    }

    readRulesFromTextFile(txtFile = null) {

    }

    exportRuleToText(txtFile = null) {

    }

    loadNote() {
        const $output = document.getElementById('note');
        const $source = document.getElementById('htmlSource');
        document.getElementById('file').onchange = function () {
            var file = this.files[0];

            var reader = new FileReader();

            reader.onload = function () {
                const text = this.result;
                $source.value = text;
                $output.innerHTML = text;

                var lines = text.split('\r\n');
                for (var line = 0; line < lines.length; line++) {
                    console.log(lines[line]);
                }
            };

            reader.readAsText(file);
        };
    }

    clearNote() {
        document.getElementById("note").innerHTML = "";
        document.getElementById("htmlSource").value = "";
        document.getElementById("file").value = "";
    }

    exportText() {
        var text = document.getElementById("htmlSource").value;
        var blob = new Blob([text], { type: "text/plain" });
        var link = document.createElement("a");

        link.href = URL.createObjectURL(blob);
        link.download = "wand tranh's note.tex";
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
    }


}


Object.freeze(VoCuc.NĂM_ELTE_ĐẦU_TIÊN_CỦA_VÔ_CỰC_ĐẦU_TIÊN);
Object.freeze(VoCuc.FIRST_CANCHI_YEAR_OF_THE_FIRST_VOCUC);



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

















