import { useEffect, useRef, useState } from 'react';
import './App.css';
import { Div, Nav, Textarea } from './components/Components';
import { CalculateSum, ListValues } from './scripts/scripts';

const ANNOTATIONS_STORAGE_KEY = 'calculact.annotations';

type Page = 'calculate' | 'annotations';

function getCurrentPage(): Page {
  return window.location.hash === '#/annotations' ? 'annotations' : 'calculate';
}

export function App() {
  const [page, setPage] = useState<Page>(getCurrentPage);
  const [annotations, setAnnotations] = useState(
    () => window.localStorage.getItem(ANNOTATIONS_STORAGE_KEY) ?? '',
  );
  const input = useRef<HTMLTextAreaElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleNavigation = () => setPage(getCurrentPage());
    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  const inputOnChange = () => {
    try {
      if(output.current && input.current) {
        const listValues = ListValues(input.current.value)
        output.current.value = `${CalculateSum(listValues)[1]}\n\nTotal: ${CalculateSum(listValues)[0].toFixed(2)}`;
      }
    } catch (error) {
      if(output.current) {
        output.current.value = `Erro: ${error instanceof Error ? error.message : String(error)}`;
      }
    }
  }
  
  return (
    <Div 
      className="app">
      <Nav activePage={page}/>
      {page === 'calculate' ? (
        <>
          <Textarea
            ref={input}
            onChange={inputOnChange}
            id='input'
            placeholder='Insira aqui o extrato para ser calculado'/>
          <Textarea
            ref={output}
            id='output'
            placeholder='Resultado'/>
        </>
      ) : (
        <Textarea
          id='annotations'
          placeholder='Anotations'
          value={annotations}
          onChange={(event) => {
            const value = event.currentTarget.value;
            setAnnotations(value);
            window.localStorage.setItem(ANNOTATIONS_STORAGE_KEY, value);
          }}
        />
      )}
    </Div>
  );
}