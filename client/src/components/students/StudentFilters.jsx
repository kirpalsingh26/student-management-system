import { Filter, X } from 'lucide-react';
import { useState } from 'react';
import {
  COURSES,
  DEPARTMENTS,
  GENDERS,
  SEMESTERS,
  SORT_OPTIONS,
  STATUSES,
  YEARS,
} from '../../constants';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Select from '../ui/Select';

const emptyFilters = {
  department: 'All',
  course: 'All',
  year: 'All',
  semester: 'All',
  gender: 'All',
  status: 'All',
  sort: 'enrollmentDate-desc',
};

export default function StudentFilters({ filters, onChange }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);

  const activeCount = Object.entries(filters).filter(
    ([key, value]) =>
      key !== 'sort' && value && value !== 'All'
  ).length;

  const apply = () => {
    onChange(draft);
    setOpen(false);
  };

  const reset = () => {
    setDraft(emptyFilters);
    onChange(emptyFilters);
    setOpen(false);
  };

  return (
    <>
      <div className="hidden lg:grid grid-cols-2 xl:grid-cols-4 gap-3">
        <FilterSelect
          label="Department"
          value={filters.department}
          options={['All', ...DEPARTMENTS]}
          onChange={(v) => onChange({ ...filters, department: v })}
        />
        <FilterSelect
          label="Course"
          value={filters.course}
          options={['All', ...COURSES]}
          onChange={(v) => onChange({ ...filters, course: v })}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          options={['All', ...STATUSES]}
          onChange={(v) => onChange({ ...filters, status: v })}
        />
        <FilterSelect
          label="Sort by"
          value={filters.sort}
          options={SORT_OPTIONS}
          onChange={(v) => onChange({ ...filters, sort: v })}
        />
        <FilterSelect
          label="Year"
          value={filters.year}
          options={['All', ...YEARS.map(String)]}
          onChange={(v) => onChange({ ...filters, year: v })}
        />
        <FilterSelect
          label="Semester"
          value={filters.semester}
          options={['All', ...SEMESTERS.map(String)]}
          onChange={(v) => onChange({ ...filters, semester: v })}
        />
        <FilterSelect
          label="Gender"
          value={filters.gender}
          options={['All', ...GENDERS]}
          onChange={(v) => onChange({ ...filters, gender: v })}
        />
        {activeCount > 0 && (
          <button
            type="button"
            onClick={reset}
            className="h-11 self-end inline-flex items-center justify-center gap-2 rounded-[12px] text-sm text-text-secondary hover:bg-surface-muted border border-border"
          >
            <X className="h-4 w-4" /> Clear filters
          </button>
        )}
      </div>

      <div className="lg:hidden flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            setDraft(filters);
            setOpen(true);
          }}
        >
          <Filter className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="ml-1 h-5 min-w-5 px-1 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </Button>
        <div className="flex-1">
          <Select
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value })}
            options={SORT_OPTIONS}
            aria-label="Sort by"
          />
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Filters">
        <div className="space-y-4">
          <Select
            label="Department"
            value={draft.department}
            onChange={(e) => setDraft({ ...draft, department: e.target.value })}
            options={['All', ...DEPARTMENTS]}
          />
          <Select
            label="Course"
            value={draft.course}
            onChange={(e) => setDraft({ ...draft, course: e.target.value })}
            options={['All', ...COURSES]}
          />
          <Select
            label="Year"
            value={draft.year}
            onChange={(e) => setDraft({ ...draft, year: e.target.value })}
            options={['All', ...YEARS.map(String)]}
          />
          <Select
            label="Semester"
            value={draft.semester}
            onChange={(e) => setDraft({ ...draft, semester: e.target.value })}
            options={['All', ...SEMESTERS.map(String)]}
          />
          <Select
            label="Gender"
            value={draft.gender}
            onChange={(e) => setDraft({ ...draft, gender: e.target.value })}
            options={['All', ...GENDERS]}
          />
          <Select
            label="Status"
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value })}
            options={['All', ...STATUSES]}
          />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={reset}>
              Reset
            </Button>
            <Button className="flex-1" onClick={apply}>
              Apply
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function FilterSelect({ label, value, options, onChange }) {
  return (
    <Select
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      options={
        typeof options[0] === 'object'
          ? options
          : options.map((o) => ({ value: o, label: o }))
      }
    />
  );
}