import styled from 'styled-components';

export const StyledDateTimeInput = styled.input.attrs({ type: 'datetime-local' })`
    width: 100%;
    background-color: #EADDFF;
    color: #6A0DAD;
    border: 1px solid #C77DFF;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 16px;
    font-family: 'Arial', sans-serif;
    transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

    &:focus {
        border-color: #6A0DAD;
        outline: none;
        box-shadow: 0 0 8px rgba(106, 13, 173, 0.5);
    }

    &:hover {
        border-color: #65558F;
    }

    &::-webkit-calendar-picker-indicator {
        filter: invert(22%) sepia(56%) saturate(563%) hue-rotate(232deg) brightness(90%) contrast(88%);
    }
`;
