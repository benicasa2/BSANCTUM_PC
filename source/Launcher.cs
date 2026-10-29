using System;
using System.IO;
using System.Diagnostics;
using System.Reflection;
using System.Windows.Forms;
[assembly: AssemblyTitle("The Black Sanctum")]
[assembly: AssemblyDescription("Lancador da aventura offline - interiores fechados")]
[assembly: AssemblyCompany("Black Sanctum - adaptacao independente")]
[assembly: AssemblyProduct("The Black Sanctum - Windows")]
[assembly: AssemblyVersion("1.2.0.0")]
[assembly: AssemblyFileVersion("1.2.0.0")]
internal static class Launcher
{
    // Usa os arquivos que acompanham o jogo, sem rede ou desempacotamento.
    [STAThread]
    private static int Main(string[] args)
    {
        try
        {
            string root = AppDomain.CurrentDomain.BaseDirectory;
            string[] required = { "JOGAR.html", "game.js", "style.css", "assets/scenes/room-01.jpg", "assets/scenes/room-24.jpg", "assets/scenes/room-11-victory.jpg" };
            foreach (string file in required)
                if (!File.Exists(Path.Combine(root, file)))
                    throw new FileNotFoundException("Extraia todo o ZIP antes de jogar. Falta o arquivo: " + file);
            // Verificacao automatizada nao abre o navegador nem altera partidas.
            if (args.Length == 1 && args[0] == "--verify") return 0;
            Process.Start(new ProcessStartInfo(Path.Combine(root, "JOGAR.html")) { UseShellExecute = true });
            return 0;
        }
        catch (Exception error)
        {
            if (args.Length == 1 && args[0] == "--verify") return 1;
            MessageBox.Show(error.Message, "The Black Sanctum", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }
}
