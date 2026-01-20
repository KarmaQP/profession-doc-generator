import { defineStore } from 'pinia';

export const useProfessionStore = defineStore('profession', {
  state: () => ({
    professions: {
      miner: {
        label: 'Шахтёр',
        skills: ['Копает руду', 'Бурит землю', 'Работает с взрывчаткой'],
      },
      blacksmith: {
        label: 'Кузнец',
        skills: ['Кует оружие', 'Работает с металлом', 'Чинит доспехи'],
      },
    },
    selectedProfession: '',
    selectedSkills: [],
    customSkill: '',
  }),
});
