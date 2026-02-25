import { useRef } from 'react';
import ParamEditor from './ParamEditor';
import type { Param, Model } from './ParamEditor';
import './App.css';

function App() {
    const editorRef = useRef<ParamEditor>(null);

    const params: Param[] = [
        { id: 1, name: 'Назначение', type: 'string' },
        { id: 2, name: 'Длина', type: 'string' },
    ];

    const model: Model = {
        paramValues: [
            { paramId: 1, value: 'повседневное' },
            { paramId: 2, value: 'макси' },
        ],
        colors: [],
    };

    const handleGetModel = () => {
        if (editorRef.current) {
            const currentModel = editorRef.current.getModel();
            console.log('Текущая модель:', currentModel);
            //alert('Модель сохранена в консоль! Проверь F12');
        }
    };

    return (
        <div className="app">
            <h1>Редактор параметров</h1>

            <div className="editor-container">
                <ParamEditor
                    ref={editorRef}
                    params={params}
                    model={model}
                />
            </div>

            <button onClick={handleGetModel}>
                Получить модель (getModel)
            </button>

            <div className="instructions">
                <h2>Инструкция:</h2>
                <ol>
                    <li>Измените значения в полях ввода</li>
                    <li>Нажмите кнопку "Получить модель"</li>
                    <li>Откройте консоль (F12) чтобы получить результат</li>
                </ol>
            </div>
        </div>
    );
}

export default App;