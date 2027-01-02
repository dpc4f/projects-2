


/***
 * 
 * class CulaUnit, Iteration, UnytValues
 * class Unit60, GroupUnytValues
 * class MahaUnit, GrandUnytValues
 * class DDAi, DoubleIteration
 * class Life, Unit60PlusPlus
 * class World
 * class VoCuc /vô cực/
 * class MonthValues
 * 
 * 
 */





    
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



Ngày mồng 1 tháng 11 - { 9, gregorian sole date }
Ngày mồng 2 tháng 11 - 10
Ngày mồng 3 tháng 11 - 11
Ngày mồng 4 tháng 11 - 12
Ngày mồng 5 tháng 11 - 13
Ngày mồng 6 tháng 11 - 14
Ngày mồng 7 tháng 11 - 15
Ngày mồng 8 tháng 11 - 16
Ngày mồng 9 tháng 11 - 17
Ngày 10 tháng 11 - 18
Ngày 11 tháng 11 - 19
Ngày 12 tháng 11 - 20
Ngày 13 tháng 11 - 21
Ngày 14 tháng 11 - 22
Ngày 15 tháng 11 - 23
Ngày 16 tháng 11 - 24
Ngày 17 tháng 11 - 25
Ngày 18 tháng 11 - 26
Ngày 19 tháng 11 27
Ngày 20 tháng 11 28
Ngày 21 tháng 11 29
Ngày 22 tháng 11 30
Ngày 23 tháng 11 31
Ngày 24 tháng 11 1
Ngày 25 tháng 11 2
Ngày 26 tháng 11 3
Ngày 27 tháng 11 4
Ngày 28 tháng 11 5
Ngày 29 tháng 11 6
Ngày 30 tháng 11 7
Ngày mồng 1 tháng 12 8
Ngày mồng 2 tháng 12 9



*/

import DateValues from "./DateValues.js";


const ZERO = 0;

export class MonthValues {

static SOLE_DATE_LUNAR_CALENDAR = [
                                    '初一', // 0
                                    '初二', //
                                    '初三', //
                                    '初四', // 3
                                    '初五', //
                                    '初六', //
                                    '初七', //
                                    '初八', // 7
                                    '初九', //
                                    '初十', //
                                    '十一', // 10
                                    '十二', //
                                    '十三', //
                                    '十四', // 13
                                    '十五', // 14 <-- full moon day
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
                                    '三十', // '廿十', 
                                    '初一',
                                    '初二'
                                ];

    static #yearNo = MonthValues.ERROR;
    static #monthLoc = MonthValues.ERROR;
    
    static #fullMoonDate = ZERO; // full moon sole date

    static ERROR = Number.MIN_SAFE_INTEGER;

    static composeDateStrFromGregorian(digiYear, monthLoc, soleDate) {
        let strDate = digiYear.toString() + "-" + monthLoc.toString() + "-" + soleDate.toString();
        
        return strDate;
    }

    static async requestLunarValues(digiYear, monthLoc) {

        /***
         * [an algorithm]
         * get lunar day of the first day
         * if it less than { 十五, day fifteenth which's indexed 14 }; then add up to day 十五 && we have fullMoonDay
         * if it greater than 十五; then have 30 - theLunarDay + 14 --> we have fullMoonDay
         * else (it is == 14) the day is the full moon day
         * 
         * cache the result so that we won't have to query the API each time the calendar is re-drawn
         * we'll follow the convention, if drop 1 day of the set { 14; 15; 16 } <-- drop 14 'N' we will have { 15; 16 }
         *
         * 
         */

        if (DateValues.isValidGregorianMonth(monthLoc) == false) return MonthValues.ERROR;
        if (CulaUnit.isValidGregorianYear(digiYear) == false) return MonthValues.ERROR;

        let bMonthHasChanged = false;
        if (MonthValues.#monthLoc == MonthValues.ERROR || MonthValues.#yearNo == MonthValues.ERROR) {
            bMonthHasChanged = true;
        } else if (MonthValues.#monthLoc != monthLoc || MonthValues.#yearNo != digiYear) {
            bMonthHasChanged = true;
        }
        
        if (!bMonthHasChanged) { 
            return MonthValues.#fullMoonDate;
        }

        MonthValues.#monthLoc = monthLoc;                        
        MonthValues.#yearNo = digiYear;
        
        let soleDate = 1;
        let bFound = false;
        let nCount = 0;

        do {
            const strDate = MonthValues.composeDateStrFromGregorian(MonthValues.#yearNo, MonthValues.#monthLoc, soleDate);
            let dateIndexAdditional = -1;

            try {
                if (strDate.length > 0) {
                    const response = await fetch('https://data.weather.gov.hk/weatherAPI/opendata/lunardate.php?date=[' + strDate + ']');
                    const result = await response.json();
                    
                    // this.#logger.LogInfor(result);

                    let cnDate = result['LunarDate'];
                    let p = cnDate.indexOf('月');
                    cnDate = cnDate.slice(p+1);       
                    let monthDateIdx = MonthValues.SOLE_DATE_LUNAR_CALENDAR.indexOf(cnDate);

                    if (monthDateIdx < 14) {
                        dateIndexAdditional = 14 - monthDateIdx;
                    } else if (monthDateIdx == 14) {
                        dateIndexAdditional = 0;
                        bFound = true;
                    } else {
                        dateIndexAdditional = (30 - monthDateIdx) + 14;
                    }

                    if (!bFound) {
                        soleDate += dateIndexAdditional;
                    }
                }
            } catch(ex) {

                // write log message
                // let logger = Logger.getLogger();
                // logger.logInfor(ex.toString());

            }
        } while (!bFound && ++nCount < 3); // nCount <= 3 to ensure we can find the date
        
        return nCount == 3 ? MonthValues.ERROR : (MonthValues.#fullMoonDate = soleDate);
    }

    get FullMoonDay() {
        return MonthValues.composeDateStrFromGregorian(MonthValues.#yearNo, MonthValues.#monthLoc, MonthValues.#fullMoonDate);
    }
}



export default class CulaUnit {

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
        
        let m = DateValues.getElteLocFromElteMonth(arr[0]);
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
        let gregorianMonthIndex = Iteration.revertElteMonthLoc(paramElteMonth);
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
        
        let ret = 365;
        
        if (pos == 0) ret = 366; // the first year which is a leap year 
        if (0 > pos || pos >= 4) ret = ZERO;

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

    static revertElteMonthLoc(elteMonthStr) {
        const idx = DateValues.getElteLocFromElteMonth(elteMonthStr);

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

export { UnytValues, Iteration };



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

export { DoubleIteration };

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

export { GroupUnyt, Unit60 };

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

export { GrandUnytValues, MahaUnit };

Object.freeze(GrandUnytValues.YEARS_COUNT);


export class Life {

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
        const m = DateValues.getElteLocFromElteMonth(arr[0]);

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

export { Unit60PlusPlus, DDAi };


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

    static NĂM_ELTE_ĐẦU_TIÊN_CỦA_VÔ_CỰC_ĐẦU_TIÊN = 2026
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

export { World, VoCuc };

Object.freeze(VoCuc.NĂM_ELTE_ĐẦU_TIÊN_CỦA_VÔ_CỰC_ĐẦU_TIÊN);
Object.freeze(VoCuc.FIRST_CANCHI_YEAR_OF_THE_FIRST_VOCUC);


