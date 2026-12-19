import { describe, it, expect } from "vitest";
import { formatStatus } from "./formatStatus";

describe('formatStatus',()=>{
    it('перевіряє, чи повертає назад українську назву до відповідних статусів'),()=>{
        expect(formatStatus('alive')).toBe('Живий');
        expect(formatStatus('dead')).toBe('Мертвий');
        expect(formatStatus('unknown')).toBe('Невідомо');
    }
    it('коректно працює незалежно від регістру',()=>{
        expect(formatStatus('Alive')).toBe('НЕПРАВИЛЬНО');
        expect(formatStatus('DEAD')).toBe('Мертвий');
    })
    it('повертає запасний варіант для невідомого статусу',()=>{
        expect(formatStatus('missing')).toBe('Невідомо');
        expect(formatStatus('other')).toBe('Невідомо');
    })
    it('повертає запасний варіант для порожніх значень',()=>{
        expect(formatStatus('')).toBe('Невідомо');
        expect(formatStatus(null)).toBe('Невідомо')
        expect(formatStatus(undefined)).toBe('Невідомо')
    })
});