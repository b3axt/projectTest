import { Component } from 'react';

// Типы данных из задания
export  interface Param {
    id: number;
    name: string;
    type: 'string';
}

export interface ParamValue {
    paramId: number;
    value: string;
}

export interface Color {
}

export interface Model {
    paramValues: ParamValue[];
    colors: Color[];
}

export interface Props {
    params: Param[];
    model: Model;
}

export interface State {
    values: Record<number, string>;
}

export class ParamEditor extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        const initialValues: Record<number, string> = {};

        props.params.forEach(param => {
            const foundValue = props.model.paramValues.find(
                pv => pv.paramId === param.id
            );
            initialValues[param.id] = foundValue ? foundValue.value : '';
        });

        this.state = {
            values: initialValues
        };
    }
    private handleChange = (paramId: number, value: string) => {
        this.setState(prev => ({
            values: {
                ...prev.values,
                [paramId]: value
            }
        }));
    };
    public getModel(): Model {
        // Преобразуем объект values в массив ParamValue[]
        const paramValues: ParamValue[] = Object.entries(this.state.values).map(
            ([paramId, value]) => ({
                paramId: Number(paramId),
                value
            })
        );

        return {
            paramValues,
            colors: this.props.model.colors // сохраняем исходные цвета
        };
    }
    private renderParamInput(param: Param) {
        const value = this.state.values[param.id] || '';
        switch (param.type) {
            case 'string':
            default:
                return (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => this.handleChange(param.id, e.target.value)}
                        data-testid={`param-input-${param.id}`}
                        style={{
                            padding: '4px 8px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            flex: 1
                        }}
                    />
                );
        }
    }

    render() {
        const { params } = this.props;

        return (
            <div
                className="param-editor"
                data-testid="param-editor"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    maxWidth: '400px'
                }}
            >
                {params.map(param => (
                    <div
                        key={param.id}
                        data-testid={`param-row-${param.id}`}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <label
                            htmlFor={`param-${param.id}`}
                            style={{
                                minWidth: '100px',
                                fontWeight: 'bold'
                            }}
                        >
                            {param.name}:
                        </label>
                        {this.renderParamInput(param)}
                    </div>
                ))}
            </div>
        );
    }
}
export default ParamEditor;