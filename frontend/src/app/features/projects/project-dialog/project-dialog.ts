import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface ProjectFormData {
  id?:string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-project-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './project-dialog.html',
  styleUrl: './project-dialog.scss',
})
export class ProjectDialog implements OnInit {
  private readonly fb = inject(FormBuilder);
  public readonly dialogRef = inject(MatDialogRef<ProjectDialog>);
  public readonly data = inject<ProjectFormData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });

  form = this.fb.nonNullable.group({
    name: [ '' , [Validators.required, Validators.maxLength(100)]],
    description: [ '' , Validators.maxLength(500)],
  });

  ngOnInit(): void {
    if (this.data) {
      this.form.patchValue(this.data);
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.form.getRawValue());
  }
}
