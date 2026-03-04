import React, { useState, useEffect } from 'react';
import { Card } from 'antd';
import { Subject } from './types';
import { getSubjects, saveSubjects } from './serviecs/localStorage';
import SubjectForm from './components/SubjectForm';
import SubjectList from './components/SubjectList';

const Bai2: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    setSubjects(getSubjects());
  }, []);

  const addSubject = (name: string) => {
    const newSubjects = [
      ...subjects,
      { id: Date.now().toString(), name },
    ];

    setSubjects(newSubjects);
    saveSubjects(newSubjects);
  };

  const deleteSubject = (id: string) => {
    const newSubjects = subjects.filter(
      (s) => s.id !== id
    );

    setSubjects(newSubjects);
    saveSubjects(newSubjects);
  };

  return (
    <Card title="Bài 2 - Quản lý học tập">
      <SubjectForm onAdd={addSubject} />
      <SubjectList
        subjects={subjects}
        onDelete={deleteSubject}
      />
    </Card>
  );
};

export default Bai2;