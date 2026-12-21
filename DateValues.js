
import  CulaUnit from './Unyt Family.js'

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


static SOLE_DATE_LUNAR_CALENDAR = [
                                    '初一',
                                    '初二',
                                    '初三',
                                    '初四',
                                    '初五',
                                    '初六',
                                    '初七',
                                    '初八',
                                    '初九',
                                    '初十',
                                    '十一',
                                    '十二',
                                    '十三',
                                    '十四',
                                    '十五', // full moon day
                                    '十六',
                                    '十七',
                                    '十八',
                                    '十九',
                                    '二十',
                                    '廿一',
                                    '廿二',
                                    '廿三',
                                    '廿四',
                                    '廿五',
                                    '廿六',
                                    '廿七',
                                    '廿八',
                                    '廿九',
                                    ['廿十', '三十'],
                                    '初一',
                                    '初二'
                                ];
    
}


/***
 * 
 * https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[2026-12-8]
十月三十


https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[2026-1]
 */
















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




