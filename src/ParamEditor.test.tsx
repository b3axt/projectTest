import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { ParamEditor } from './ParamEditor';
import type { Param, Model } from './ParamEditor';

describe('ParamEditor', () => {
    const mockParams: Param[] = [
        { id: 1, name: 'Назначение', type: 'string' },
        { id: 2, name: 'Длина', type: 'string' },
        { id: 3, name: 'Цвет', type: 'string' },
    ];

    const mockModel: Model = {
        paramValues: [
            { paramId: 1, value: 'повседневное' },
            { paramId: 2, value: 'макси' },
        ],
        colors: [],
    };
    const renderEditor = (props = {}) => {
        const defaultProps = {
            params: mockParams,
            model: mockModel,
        };
        return render(<ParamEditor {...defaultProps} {...props} />);
    };

    describe('поля', () => {
        it('все параметры из props.params', () => {
            renderEditor();

            expect(screen.getByTestId('param-row-1')).toBeInTheDocument();
            expect(screen.getByTestId('param-row-2')).toBeInTheDocument();
            expect(screen.getByTestId('param-row-3')).toBeInTheDocument();

            expect(screen.getByText('Назначение:')).toBeInTheDocument();
            expect(screen.getByText('Длина:')).toBeInTheDocument();
            expect(screen.getByText('Цвет:')).toBeInTheDocument();

            const inputs = screen.getAllByTestId(/^param-input-/);
            expect(inputs).toHaveLength(3);
        });

        it('для корректной обработки если пустой список', () => {
            renderEditor({ params: [] });

            expect(screen.queryByTestId(/^param-row-/)).not.toBeInTheDocument();
        });
    });

    describe('инициализация из model', () => {
        it('заполняет поля значениями из model.paramValues', () => {
            renderEditor();

            const input1 = screen.getByTestId('param-input-1') as HTMLInputElement;
            const input2 = screen.getByTestId('param-input-2') as HTMLInputElement;
            const input3 = screen.getByTestId('param-input-3') as HTMLInputElement;

            expect(input1.value).toBe('повседневное');
            expect(input2.value).toBe('макси');
            expect(input3.value).toBe('');
        });

        it('корректно работает с частичной моделью', () => {
            const partialModel: Model = {
                paramValues: [{ paramId: 2, value: 'мини' }],
                colors: [],
            };

            renderEditor({ model: partialModel });

            const input1 = screen.getByTestId('param-input-1') as HTMLInputElement;
            const input2 = screen.getByTestId('param-input-2') as HTMLInputElement;

            expect(input1.value).toBe(''); // Нет в модели
            expect(input2.value).toBe('мини');
        });
    });

    describe('getModel', () => {
        it('возвращает актуальную модель после изменений', () => {
            const ref = React.createRef<ParamEditor>();
            render(<ParamEditor ref={ref} params={mockParams} model={mockModel} />);

            const input1 = screen.getByTestId('param-input-1');
            const input2 = screen.getByTestId('param-input-2');
            const input3 = screen.getByTestId('param-input-3');

            fireEvent.change(input1, { target: { value: 'вечернее' } });
            fireEvent.change(input2, { target: { value: 'миди' } });
            fireEvent.change(input3, { target: { value: 'желтый' } });

            expect(ref.current).toBeDefined();
            const result = ref.current?.getModel();

            expect(result).toEqual({
                paramValues: [
                    { paramId: 1, value: 'вечернее' },
                    { paramId: 2, value: 'миди' },
                    { paramId: 3, value: 'желтый' },
                ],
                colors: [],
            });
        });
    });
    describe('взаимодействие с пользователем', () => {
        it('обновляет значение при вводе текста', () => {
            renderEditor();

            const input1 = screen.getByTestId('param-input-1') as HTMLInputElement;
            expect(input1.value).toBe('повседневное');

            fireEvent.change(input1, { target: { value: 'новое значение' } });
            expect(input1.value).toBe('новое значение');
        });

        it('пустые значения', () => {
            renderEditor();

            const input1 = screen.getByTestId('param-input-1') as HTMLInputElement;
            fireEvent.change(input1, { target: { value: '' } });

            expect(input1.value).toBe('');
        });
    });
});