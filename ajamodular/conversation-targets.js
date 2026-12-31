(function () { 'use strict';
function createConversationTargets(ajaStorage, DEFAULT_CONVERSATION_TARGET) {
    const holidayDayKey = 'gcp_holidayTargetDay';
    const goalDate = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Fortaleza',year:'numeric',month:'2-digit',day:'2-digit'});
    const validTarget = value => Number.isSafeInteger(value) && value > 0;
    function readTarget(key, fallback) {
        const value = Number(ajaStorage.getItem(key));
        return validTarget(value) ? value : fallback;
    }
    return {
        get normal() { return readTarget('gcp_conversationTarget', DEFAULT_CONVERSATION_TARGET); },
        set normal(value) { if (validTarget(Number(value))) ajaStorage.setItem('gcp_conversationTarget', Number(value)); },
        get holiday() { return readTarget('gcp_holidayConversationTarget', 27); },
        set holiday(value) { if (validTarget(Number(value))) ajaStorage.setItem('gcp_holidayConversationTarget', Number(value)); },
        get isHoliday() { return ajaStorage.getItem(holidayDayKey) === goalDate.format(new Date()); },
        get current() { return this.isHoliday ? this.holiday : this.normal; },
        toggleHoliday() { ajaStorage.setItem(holidayDayKey, this.isHoliday ? '' : goalDate.format(new Date())); }
    };
}

const current = document.currentScript;
const ticket = new URL(current.dataset?.ajaSourceUrl || current.src).searchParams.get('ticket');
window.__AJA_ACCEPT_GOALS_UPDATE__?.(ticket, "1.6.164", createConversationTargets);
})();