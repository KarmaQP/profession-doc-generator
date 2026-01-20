<template>
  <form @submit.prevent="submitForm" class="card p-4 shadow-sm">
    <h4 class="mb-3">
      <i class="fa-solid fa-helmet-safety me-2"></i>
      Выбор профессии
    </h4>

    <!-- Select -->
    <div class="mb-3">
      <label class="form-label">Профессия</label>
      <select v-model="store.selectedProfession" class="form-select">
        <option disabled value="">Выберите профессию</option>
        <option
          v-for="(prof, key) in store.professions"
          :key="key"
          :value="key"
        >
          {{ prof.label }}
        </option>
      </select>
    </div>

    <!-- Checkboxes -->
    <div v-if="currentProfession" class="mb-3">
      <label class="form-label">Навыки</label>

      <div
        v-for="skill in currentProfession.skills"
        :key="skill"
        class="form-check"
      >
        <input
          class="form-check-input"
          type="checkbox"
          :value="skill"
          v-model="store.selectedSkills"
        />
        <label class="form-check-label">
          {{ skill }}
        </label>
      </div>
    </div>

    <!-- Custom input -->
    <div v-if="currentProfession" class="mb-3">
      <label class="form-label">Дополнительно</label>
      <input
        v-model="store.customSkill"
        type="text"
        class="form-control"
        placeholder="Введите свой навык"
      />
    </div>

    <!-- Submit -->
    <button class="btn btn-primary w-100" :disabled="!isFormValid">
      <i class="fa-solid fa-file-word me-2"></i>
      Сформировать Word
    </button>
  </form>
</template>

<script setup>
import { computed } from 'vue';
import { useProfessionStore } from '../stores/professionStore';
import { generateDocx } from '../utils/generateDocx';

const store = useProfessionStore();

const currentProfession = computed(
  () => store.professions[store.selectedProfession],
);

const isFormValid = computed(() => {
  return !!store.selectedProfession;
});

function submitForm() {
  generateDocx({
    profession: currentProfession.value.label,
    skills: store.selectedSkills,
    customSkill: store.customSkill,
  });
}
</script>
