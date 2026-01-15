import { Component } from '@angular/core';

type ChatAuthor = 'user' | 'bot';

interface ChatMessage {
  from: ChatAuthor;
  text: string;
  timestamp: Date;
}

@Component({
  selector: 'app-chat-bot',
  templateUrl: './chat-bot.component.html',
  styleUrls: ['./chat-bot.component.css']
})
export class ChatBotComponent {
  isOpen = false;
  input = '';
  sending = false;

  messages: ChatMessage[] = [
    {
      from: 'bot',
      text: 'Hi 👋 I’m the MentorMindAI Career Coach. Tell me your favourite subjects, marks and what you enjoy, and I’ll suggest careers & courses.',
      timestamp: new Date()
    }
  ];

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  close(): void {
    this.isOpen = false;
  }

  send(): void {
    const trimmed = this.input.trim();
    if (!trimmed || this.sending) return;

    // Push user message
    this.messages.push({
      from: 'user',
      text: trimmed,
      timestamp: new Date()
    });

    this.input = '';
    this.sending = true;

    // Simulate thinking delay – later you can call your API here
    setTimeout(() => {
      const reply = this.buildReply(trimmed);
      this.messages.push({
        from: 'bot',
        text: reply,
        timestamp: new Date()
      });
      this.sending = false;
    }, 400);
  }

  private buildReply(userText: string): string {
    const t = userText.toLowerCase();
    const suggestions: string[] = [];
    const advice: string[] = [];

    if (t.includes('math') || t.includes('physics') || t.includes('engineering')) {
      suggestions.push(
        'BSc Computer Science',
        'BEng / BSc Engineering (Electrical, Mechanical, Industrial)',
        'BSc Data Science / Analytics'
      );
      advice.push(
        'Keep Maths and Physical Sciences strong (aim for 60%+).',
        'Look for degrees that include programming, calculus and statistics.'
      );
    }

    if (t.includes('it') || t.includes('coding') || t.includes('programming') || t.includes('software')) {
      suggestions.push(
        'BSc Computer Science',
        'Diploma in Software Development',
        'Information Technology or Software Engineering'
      );
      advice.push(
        'Start learning a language like Python or JavaScript while in high school.',
        'Strong Maths and logical reasoning are important for most IT programmes.'
      );
    }

    if (t.includes('business') || t.includes('commerce') || t.includes('accounting') || t.includes('economics')) {
      suggestions.push(
        'BCom Accounting',
        'BCom Economics',
        'BCom Business Management / Finance'
      );
      advice.push(
        'Take Accounting, Business Studies and Mathematics if possible.',
        'Look at programmes that include finance, entrepreneurship and economics.'
      );
    }

    if (t.includes('law') || t.includes('legal')) {
      suggestions.push(
        'LLB (Bachelor of Laws)',
        'BA Law or BCom Law (then LLB)'
      );
      advice.push(
        'Strong language marks and reading comprehension are important.',
        'Look at universities with good Moot Court / debating opportunities.'
      );
    }

    if (t.includes('health') || t.includes('medicine') || t.includes('nurse') || t.includes('bio')) {
      suggestions.push(
        'MBChB (Medicine)',
        'BSc Nursing',
        'BSc Biomedicine / Medical Sciences'
      );
      advice.push(
        'Focus on Life Sciences, Physical Sciences and Mathematics.',
        'Health programmes are competitive – aim for high averages and community/volunteering experience.'
      );
    }

    if (t.includes('design') || t.includes('art') || t.includes('creative') || t.includes('media')) {
      suggestions.push(
        'Graphic Design / Visual Communication',
        'Multimedia / UX Design',
        'Film, Media & Communication'
      );
      advice.push(
        'Build a small portfolio (art, designs, videos, etc.).',
        'Subjects like Visual Arts, Design and IT (for UX / digital) can help.'
      );
    }

    if (suggestions.length === 0) {
      return 'Thanks for sharing! Tell me:\n\n• Your favourite subjects (e.g. Maths, Life Sciences, History)\n• Any careers you’ve thought about\n• Your approximate marks (e.g. “around 60% in Maths, 70% English”).\n\nI’ll then suggest specific programmes and directions you can explore.';
    }

    const uniqueSuggestions = [...new Set(suggestions)];
    const uniqueAdvice = [...new Set(advice)];

    let reply = 'Based on what you shared, here are some programmes you could explore:\n\n';
    reply += uniqueSuggestions.map(s => `• ${s}`).join('\n');

    if (uniqueAdvice.length) {
      reply += '\n\nNext steps:\n';
      reply += uniqueAdvice.map(a => `• ${a}`).join('\n');
    }

    reply += '\n\nYou can send me another message with more detail (e.g. “I get 75% in Maths and enjoy coding”) and I’ll refine the suggestions.';

    return reply;
  }
}
