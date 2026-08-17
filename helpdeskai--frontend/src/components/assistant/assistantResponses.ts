/**
 * Frontend-only, keyword based response engine for the HelpDeskAI
 * assistant widget. No AI backend / external API calls are made here —
 * this is intentionally a simple rule-based first version.
 */

export const PRINTER_TIP =
  "Yazıcı sorunları için şu adımları kontrol edebilirsiniz:\n" +
  "1. Yazıcının açık olduğundan emin olun.\n" +
  "2. USB veya ağ bağlantısını kontrol edin.\n" +
  "3. Yazıcı kuyruğunu temizleyin.\n" +
  "4. Hâlâ sorun varsa ticket oluşturun.";

export const INTERNET_TIP =
  "İnternet bağlantı sorunları için şu adımları deneyebilirsiniz:\n" +
  "1. Kablolu/kablosuz bağlantınızı kontrol edin.\n" +
  "2. Modem/router'ı yeniden başlatın.\n" +
  "3. VPN kullanıyorsanız kapatıp tekrar deneyin.\n" +
  "4. Sorun devam ederse ticket oluşturun.";

export const PASSWORD_TIP =
  "Şifre ile ilgili yardım için:\n" +
  "1. Caps Lock tuşunun kapalı olduğundan emin olun.\n" +
  "2. \"Şifremi Unuttum\" seçeneğini deneyin (varsa).\n" +
  "3. Hesabınız kilitlendiyse IT departmanına bildirin.\n" +
  "4. Yardım için ticket oluşturabilirsiniz.";

export const FALLBACK_TIP =
  "Anladığımdan emin olamadım 🤔 Aşağıdaki hızlı işlemlerden birini " +
  "seçebilir ya da mesajınıza \"yazıcı\", \"internet\" veya \"şifre\" " +
  "gibi anahtar kelimeler ekleyebilirsiniz.";

export interface AssistantReply {
  text: string;
  navigateTo?: string;
}

export function getAssistantReply(rawInput: string): AssistantReply {
  const input = rawInput.toLocaleLowerCase("tr-TR");

  if (input.includes("yazıcı") || input.includes("yazici") || input.includes("printer")) {
    return { text: PRINTER_TIP };
  }

  if (
    input.includes("internet") ||
    input.includes("wifi") ||
    input.includes("wi-fi") ||
    input.includes("bağlan") ||
    input.includes("baglan")
  ) {
    return { text: INTERNET_TIP };
  }

  if (
    input.includes("şifre") ||
    input.includes("sifre") ||
    input.includes("parola") ||
    input.includes("password")
  ) {
    return { text: PASSWORD_TIP };
  }

  if (
    (input.includes("yeni") && input.includes("ticket")) ||
    input.includes("ticket oluştur") ||
    input.includes("ticket olustur")
  ) {
    return {
      text: "Sizi yeni ticket oluşturma sayfasına yönlendiriyorum.",
      navigateTo: "/tickets/new",
    };
  }

  if (
    input.includes("ticketlarım") ||
    input.includes("ticketlarim") ||
    (input.includes("ticket") &&
      (input.includes("görüntüle") ||
        input.includes("goruntule") ||
        input.includes("listele") ||
        input.includes("göster") ||
        input.includes("goster")))
  ) {
    return {
      text: "Sizi ticketlarınıza yönlendiriyorum.",
      navigateTo: "/tickets",
    };
  }

  return { text: FALLBACK_TIP };
}
