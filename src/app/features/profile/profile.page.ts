import { Component, signal } from '@angular/core';
import { UserProfile } from '../../core/models/profile.models';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage {

  profile = signal<UserProfile>({
    id: '1',
    name: 'Joy Barbosa',
    username: 'joybarbosa',
    avatarUrl: 'https://i.pravatar.cc/300',
    bio: 'Apaixonado por tecnologia, conexões reais e boas conversas.',

    roles: {
      user: true,
      host: false
    },

    media: [
      { id: '1', type: 'image', url: 'https://picsum.photos/400/600?1' },
      { id: '2', type: 'image', url: 'https://picsum.photos/400/600?2' },
      { id: '3', type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: '4', type: 'image', url: 'https://picsum.photos/400/600?3' },
      { id: '5', type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4' }
    ]
  });

  editProfile() {
    console.log('Editar perfil');
    // no futuro: navega para /profile/edit
  }
}
