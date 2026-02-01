import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UserProfile } from "../../../core/models/profile.models";

@Component({
  standalone: true,
  selector: 'app-edit-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-profile.page.html',
  styleUrl: './edit-profile.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditProfilePage {

  profile = signal<UserProfile>({
    id: '1',
    name: 'Joy Barbosa',
    username: 'joybarbosa',
    bio: 'Criador no MeetX 🚀',
    avatarUrl: 'https://i.pravatar.cc/300',
    roles: { user: true , host: false },
    media: []
  });

  onAvatarChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.profile.update(p => ({
      ...p,
      avatarUrl: URL.createObjectURL(file)
    }));
  }

  saveProfile() {
    console.log('Perfil salvo:', this.profile());
    // futura integração com API
  }
}