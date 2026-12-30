
import Logger from './Re-used Components.js'
import { Sleep } from './Re-used Components.js'
import DateValues from './DateValues.js'

// const sleep = milliseconds => {
//             return new Promise(resolve => setTimeout(resolve, milliseconds));
//         };

/***
 * [; nr] improve the JavaScript class TimeValues
 * 
 * 
 */ // --> done

export default class TimeValues {

    /***
     * [; nr] check how many ways to construct a JavaScript class; are there things like ctor overloading .?
     * 
     * 
     */ // --> done

    static ERROR = Number.MIN_SAFE_INTEGER; // in fact; define constant(s)

    #h = null;
    #m = null;
    #s = null;
    // #ms;
    // #freshTimeLevels;

    #logger;
    #subscribers = [];

    static IsTimeValuesReady = false;

    constructor(bEnableLogging = true) { 
        /***
         * [Request 4 Comments]
         * @recent time due to not necessary to set TimeValues therefore leave the ctor as it is
         * 
         */ // --> done [modified the ctor]

        /***
         * [; nr] re-write this ctor using APIs to query time sever(s) to have up-to-date values
         * 
         * 
         */ // --> done
  
        // this.#callback = updatePlatonTime;
        this.idcb = null;
        
        this.useDefaultValues(); // use default values needed 4 logging feature to work; although it might not a correct time value
        
        if (bEnableLogging) {
            this.initializeLogging(); // init logger after Timevalues' ctor .1 second
        }
        
        this.timeTheRecent(); // otherwise measure the time in .1 second
       
        void (async () => {
            while (!this.#h) {
                await Sleep(500);
            }

            // periodically sync local time w/ time server
            setInterval(() => this.timeTheRecentMoment(), TimeValues.Constants.CANH_GIỜ_TÍNH_THEO_MIÊU_LY_GIÂY);
        })();

    }

    async timeTheRecent(duration = 1) { // 1, second; 2, minute; 3, hour; 0, CANH_GIỜ
        await this.timeTheRecentMoment();
        

        switch (duration) {
            case 1:
                this.updateTimeWithIntervalOneSecond();
            break;
        
            case 2:
                this.updateTimeWithIntervalOneMinute();
                break;
        
            default:
                break;
        }
    }

    initializeLogging() {
        
        //await this.timeTheRecentMoment(); // this will have value for being used when assigning it to the Singleton logger
        this.#logger = Logger.getLogger();
        this.#logger.TimeVal = this;

    }

    addSubscribers(object) {
        if (!object) return;
        this.#subscribers.push(object);
    }

    notifySubscribers() {
        this.#subscribers.forEach((s) => 
        {
            s.dispatchEvent(new CustomEvent('newtime_second'));
        });
    }
    /***
     * [; nr] check how to use async / await appropriately
     * 
     * 
     */ // --> done

    async timeTheRecentMoment() {

        /***
        * [; nr] change this method to use async / await
        * 
        */ // --> done
        // this.#logger.logInfor("timeTheRecentMoment gets called");
        let strJsonThoiGian = TimeValues.ERROR;
        
        try {
            TimeValues.IsTimeValuesReady = false;
            let response = await fetch('http://localhost:8080/api/TimeRequester');  
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            strJsonThoiGian = await response.json();
            const [, gioPhut] = strJsonThoiGian.split(" ");

            /***
             * [; nr] replace all NO_OP command in ternary evaluation
             * 
             */ // --> done
            

            /***
             * [; nr] check why there's no log message from timeTheRecentMoment
             * 
             */ // --> done

            this.#logger && (this.#logger.logInfor("Response from DLL: " + gioPhut, true, 'timeTheRecentMoment'));
            
            TimeValues.IsTimeValuesReady = true;
            const [hh, mm, ss] = gioPhut.split(":");    
            this.Hour = parseInt(hh);
            this.Minute = parseInt(mm);
            this.Second = parseInt(ss);

            return;
        }
        catch (error) 
        {

            // This catches the "Failed to fetch" error gracefully
            // console.error('Network error or CORS issue occurred:', error);
        
            this.#logger && this.#logger.logInfor('Use the time queried from Windows OS as a replacement ...');
            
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
                this.#logger && this.#logger.logInfor("[timeTheRecentMoment] finally block - use default values!");
                this.useDefaultValues();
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

        /***
         * [; nr] investigate the sublte bug in displaying Galway time
         * 
         */ // --> done

        let ret = '';
        let tmp = this.#h + additionalHours;
        
        while (tmp < 0) {
            tmp = tmp < 0 ? 24 + tmp : tmp;
        }
         
        let hh = String(tmp % 24).padStart(2, '0');
        let mm = String(this.#m).padStart(2, '0');
        let ss = String(this.#s).padStart(2, '0');
        ret = `${hh}:${mm}` + (bSecond ? `:${ss}` : '');
        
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
        
        // notify subscribers
        this.notifySubscribers();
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

         // notify subscribers
        this.notifySubscribers();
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
        
        if (this.#logger) this.#logger.logInfor('remain of here minute in milliseconds: ' + RemainingOfHereMinuteInMilliseconds.toString());
        if (this.idcb) clearInterval(this.idcb);

        setTimeout(() => {
            this.#s = 0;
            this.idcb = setInterval(() => this.increaseMinute(), TimeValues.Constants.WAN_MINUTE_IN_MILLISECONDS);
            this.increaseMinute(); // doesn't cost much
        }, RemainingOfHereMinuteInMilliseconds + 12); // 12 milli-seconds added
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
        this.idcb && clearInterval(this.idcb);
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



