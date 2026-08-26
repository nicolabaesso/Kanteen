import {Theme} from "@primevue/themes";

export class ThemeModeUtils {
    public static setTheme(themeMode:'system'|'dark'|'light'){
        if (themeMode === 'system') {
            const isDarkModeSystemSet=window.matchMedia("(prefers-color-scheme: dark)").matches;
            isDarkModeSystemSet ? ThemeModeUtils.addDarkClassList() : ThemeModeUtils.removeDarkClassList();
        }
        else if (themeMode === 'dark') {
            ThemeModeUtils.addDarkClassList()
        }
        else {
            ThemeModeUtils.removeDarkClassList();
        }
        localStorage.setItem('themeMode', themeMode);
    }

    public static getTheme():'system'|'dark'|'light'{
        const savedTheme = localStorage.getItem('themeMode');
        return savedTheme ? savedTheme as 'system'|'dark'|'light' : 'system';
    }

    private static addDarkClassList(){
        if(!document.documentElement.classList.contains('dark-mode')){
            document.documentElement.classList.add('dark-mode');
        }
    }

    private static removeDarkClassList(){
        if(document.documentElement.classList.contains('dark-mode')){
            document.documentElement.classList.remove('dark-mode');
        }
    }
}