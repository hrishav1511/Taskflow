import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom, map } from 'rxjs';
import {
  ConfirmationDialog,
  ConfirmationDialogData,
} from './confirmation-dialog';

@Injectable({ providedIn: 'root' })
export class ConfirmationDialogService {
  private readonly dialog = inject(MatDialog);

  confirm(message: string): Promise<boolean> {
    const dialogRef = this.dialog.open<
      ConfirmationDialog,
      ConfirmationDialogData,
      boolean
    >(ConfirmationDialog, {
      data: { message },
      panelClass: 'taskflow-dialog',
      width: '440px',
      maxWidth: 'calc(100vw - 24px)',
      role: 'alertdialog',
      ariaLabelledBy: 'confirmation-title',
      ariaDescribedBy: 'confirmation-message',
      autoFocus: 'first-tabbable',
    });

    return firstValueFrom(
      dialogRef.afterClosed().pipe(map((confirmed) => confirmed === true)),
    );
  }
}
