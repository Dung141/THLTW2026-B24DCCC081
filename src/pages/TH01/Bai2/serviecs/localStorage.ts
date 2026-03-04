import { Subject } from '../types';

const KEY = 'subjects';

export const getSubjects = (): Subject[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSubjects = (subjects: Subject[]) => {
  localStorage.setItem(KEY, JSON.stringify(subjects));
};