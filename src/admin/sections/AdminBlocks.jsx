import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, useToast, Field, Input, Textarea, RichTextarea, T, ImageUpload } from '../ui/AdminUI';
import { Save, LayoutTemplate, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

function AdminBlocks() {
  const [blocks, setBlocks] = useState(adminStore.getBlocks());
  const [faqs, setFaqs] = useState(adminStore.getFAQ());
  const [steps, setSteps] = useState(adminStore.getSteps());
  const [whyUsItems, setWhyUsItems] = useState(adminStore.getWhyUsItems());
  const [requiredDocsItems, setRequiredDocsItems] = useState(adminStore.getRequiredDocsItems());
  const [termsGeneralItems, setTermsGeneralItems] = useState(adminStore.getTermsGeneralItems());
  const [aboutFeatures, setAboutFeatures] = useState(adminStore.getAboutFeatures());
  const [builtSteps, setBuiltSteps] = useState(adminStore.getBuiltSteps());
  const [builtBenefits, setBuiltBenefits] = useState(adminStore.getBuiltBenefits());
  const { show, Toast } = useToast();

  const handleSave = () => {
    adminStore.saveBlocks(blocks);
    adminStore.saveFAQ(faqs);
    adminStore.saveSteps(steps);
    adminStore.saveWhyUsItems(whyUsItems);
    adminStore.saveRequiredDocsItems(requiredDocsItems);
    adminStore.saveTermsGeneralItems(termsGeneralItems);
    adminStore.saveAboutFeatures(aboutFeatures);
    adminStore.saveBuiltSteps(builtSteps);
    adminStore.saveBuiltBenefits(builtBenefits);
    show('Весь контент успешно сохранен!');
  };

  const updateField = (blockKey, fieldKey, value) => {
    setBlocks(prev => ({
      ...prev,
      [blockKey]: {
        ...prev[blockKey],
        [fieldKey]: value
      }
    }));
  };

  const updateNestedField = (blockKey, nestedKey, fieldKey, value) => {
    setBlocks(prev => ({
      ...prev,
      [blockKey]: {
        ...prev[blockKey],
        [nestedKey]: {
          ...prev[blockKey][nestedKey],
          [fieldKey]: value
        }
      }
    }));
  };

  const blockLabels = {
    whyUs: "Секция: Почему мы",
    leaseSteps: "Секция: Шаги к вашему новому автомобилю",
    builtAroundYou: "Секция: Как работает исламский лизинг?",
    goodHands: "Секция: Наши партнеры (логотипы)",
    requiredDocs: "Секция: Необходимые документы",
    termsPage: "Страница Условия: Текст",
    aboutUs: "Страница О нас: Текст",
    partnersPage: "Страница Партнеры: Текст"
  };

  return (
    <div style={{ paddingBottom: '100px' }}>
      <SectionHeader
        title="Контент страниц (Текстовые блоки)"
        subtitle="Здесь вы можете изменить заголовки и тексты для различных секций на сайте"
        action={<Btn onClick={handleSave}><Save size={16} /> Сохранить изменения</Btn>}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
        {Object.entries(blocks).map(([blockKey, blockData]) => (
          <div key={blockKey} style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '16px', padding: '24px'
          }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '1.1rem', margin: '0 0 20px' }}>
              <LayoutTemplate size={20} color={T.green} />
              {blockLabels[blockKey] || blockKey}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {Object.entries(blockData).map(([fieldKey, value]) => {
                if (typeof value === 'object' && value !== null) {
                  // Handle nested objects like 'hero'
                  return (
                    <div key={fieldKey} style={{ padding: '15px', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', marginTop: '10px' }}>
                      <h4 style={{ color: T.green, fontSize: '0.85rem', marginBottom: '15px', textTransform: 'uppercase' }}>Настройки баннера ({fieldKey})</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {Object.entries(value).map(([subKey, subValue]) => (
                          <Field key={subKey} label={subKey.toUpperCase()}>
                            {subKey.toLowerCase().includes('image') ? (
                              <ImageUpload value={subValue} onChange={v => updateNestedField(blockKey, fieldKey, subKey, v)} />
                            ) : subValue.length > 50 ? (
                              <RichTextarea
                                value={subValue}
                                onChange={e => updateNestedField(blockKey, fieldKey, subKey, e.target.value)}
                                rows={2}
                              />
                            ) : (
                              <Input value={subValue} onChange={e => updateNestedField(blockKey, fieldKey, subKey, e.target.value)} />
                            )}
                          </Field>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Field key={fieldKey} label={fieldKey.toUpperCase()}>
                    {value.length > 50 || fieldKey === 'content' ? (
                      <RichTextarea
                        value={value}
                        onChange={e => updateField(blockKey, fieldKey, e.target.value)}
                        rows={fieldKey === 'content' ? 4 : 2}
                      />
                    ) : (
                      <Input
                        value={value}
                        onChange={e => updateField(blockKey, fieldKey, e.target.value)}
                      />
                    )}
                  </Field>
                );
              })}
            </div>
          </div>
        ))}

        {/* Generic List Renderer helper */}
        {[
          { title: 'Как работает лизинг (Главная): Шаги', data: builtSteps, setFn: setBuiltSteps, fields: ['title', 'subtitle', 'number'] },
          { title: 'Как работает лизинг (Главная): Преимущества', data: builtBenefits, setFn: setBuiltBenefits, fields: ['text'] },
          { title: 'Вопросы и ответы (FAQ)', data: faqs, setFn: setFaqs, fields: ['question', 'answer'] },
          { title: 'Шаги лизинга', data: steps, setFn: setSteps, fields: ['title', 'text'] },
          { title: 'Карточки "Почему мы"', data: whyUsItems, setFn: setWhyUsItems, fields: ['title', 'text', 'icon', 'link', 'pdfUrl'] },
          { title: 'Необходимые документы', data: requiredDocsItems, setFn: setRequiredDocsItems, fields: ['title', 'icon'] },
          { title: 'Условия финансирования', data: termsGeneralItems, setFn: setTermsGeneralItems, fields: ['text'] },
          { title: 'О нас: Преимущества', data: aboutFeatures, setFn: setAboutFeatures, fields: ['title', 'text'] },
        ].map(({ title, data, setFn, fields }, listIndex) => (
          <div key={listIndex} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '16px', padding: '24px'
          }}>
            <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: '0 0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>{title}</span>
              <Btn size="sm" onClick={() => {
                const newItem = { id: Date.now() };
                fields.forEach(f => newItem[f] = '');
                setFn([...data, newItem]);
              }}><Plus size={14} /> Добавить</Btn>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {data.map((item, idx) => (
                <div key={item.id || idx} style={{
                  background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '12px',
                  display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                    <span style={{ color: T.textMuted, fontSize: '0.75rem' }}>Элемент #{idx + 1}</span>
                    <button onClick={() => setFn(data.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {fields.map(f => {
                      const isPdf = f === 'pdfUrl';
                      return (
                        <Field key={f} label={isPdf ? '📄 PDF документ (URL или файл)' : f.toUpperCase()}>
                          {isPdf ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <Input
                                value={item[f] || ''}
                                onChange={e => {
                                  const newData = [...data];
                                  newData[idx] = { ...newData[idx], [f]: e.target.value };
                                  setFn(newData);
                                }}
                                placeholder="https://example.com/document.pdf"
                              />
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <label style={{
                                  padding: '7px 14px', borderRadius: '8px', fontSize: '0.83rem',
                                  border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)',
                                  color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontFamily: "'Inter', sans-serif"
                                }}>
                                  📎 Загрузить PDF
                                  <input type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => {
                                    const file = e.target.files[0];
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onload = ev => {
                                      const newData = [...data];
                                      newData[idx] = { ...newData[idx], [f]: ev.target.result };
                                      setFn(newData);
                                    };
                                    reader.readAsDataURL(file);
                                  }} />
                                </label>
                                {item[f] && <span style={{ color: '#00A651', fontSize: '0.78rem' }}>✓ PDF прикреплен</span>}
                                {item[f] && (
                                  <button onClick={() => {
                                    const newData = [...data];
                                    newData[idx] = { ...newData[idx], [f]: '' };
                                    setFn(newData);
                                  }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.78rem' }}>
                                    ✕ Удалить
                                  </button>
                                )}
                              </div>
                            </div>
                          ) : (
                            <Input
                              value={item[f] || ''}
                              onChange={e => {
                                const newData = [...data];
                                newData[idx] = { ...newData[idx], [f]: e.target.value };
                                setFn(newData);
                              }}
                            />
                          )}
                        </Field>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        position: 'fixed', bottom: '30px', right: '30px', zIndex: 100,
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        <Btn onClick={handleSave} size="lg"><Save size={20} /> Сохранить весь контент</Btn>
      </div>
      {Toast}
    </div>
  );
}

export default AdminBlocks;
