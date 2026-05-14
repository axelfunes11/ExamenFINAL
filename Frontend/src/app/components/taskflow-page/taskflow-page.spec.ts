import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowPage } from './taskflow-page';

describe('TaskflowPage', () => {
  let component: TaskflowPage;
  let fixture: ComponentFixture<TaskflowPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskflowPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
