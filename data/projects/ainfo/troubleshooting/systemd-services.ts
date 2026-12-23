import type { TroubleshootingCase } from "@/types/case-study"

export const systemdServices: TroubleshootingCase = {
  category: "배포",
  title: "우분투 서버에서 Daphne·Gunicorn 서비스가 실행되지 않음",
  problem: "서비스로 등록해 실행했지만 두 서버가 정상 상태가 되지 않았습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `daphne, gunicorn 서버의 서비스 설정 후 실행했는데, status로 확인하면 정상적을 실행되지 않았음.

\`\`\`python
sudo systemctl start gunicorn && sudo systemctl start daphne
\`\`\`

\`\`\`python
daphne.service - Daphne ASGI Server for Django Channels
     Loaded: loaded (/etc/systemd/system/daphne.service; disabled; vendor preset: enabled)
     Active: failed (Result: exit-code) since Wed 2025-03-12 05:56:29 UTC; 2min 17s ago
    Process: 7647 ExecStart=/home/ubuntu/AInfo-Backend/venv/bin/daphne -b 127.0.0.1 -p 9000 config.asgi:application (code=exited, status=1/FAILURE)
   Main PID: 7647 (code=exited, status=1/FAILURE)
        CPU: 593ms

Mar 12 05:56:28 ip-172-31-38-254 systemd[1]: daphne.service: Failed with result 'exit-code'.
Mar 12 05:56:29 ip-172-31-38-254 systemd[1]: daphne.service: Scheduled restart job, restart counter is at 5.
Mar 12 05:56:29 ip-172-31-38-254 systemd[1]: Stopped Daphne ASGI Server for Django Channels.
Mar 12 05:56:29 ip-172-31-38-254 systemd[1]: daphne.service: Start request repeated too quickly.
Mar 12 05:56:29 ip-172-31-38-254 systemd[1]: daphne.service: Failed with result 'exit-code'.
Mar 12 05:56:29 ip-172-31-38-254 systemd[1]: Failed to start Daphne ASGI Server for Django Channels.
\`\`\``,
    },
    {
      label: "원인",
      format: "markdown",
      body: `- 우분투의 systemd는 서비스 유닛 파일들을 \`/etc/systemd/system/\`경로에서 읽어들이며, 이를 **메모리에 캐싱해둠**
- 새로운 \`.service\` 파일을 추가하거나 기존 파일을 수정한 후, \`sudo systemctl daemon-reload\` 명령을 실행하지 않으면, 캐싱되어있는 메모리에는 변화가 없어서 새로 설정한 **서비스가 반영되지 않음.**`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- 서비스 파일 작성 후, 아래 명령어를 실행하여 systemd에 변경 사항을 반영해줌

\`\`\`python
sudo systemctl daemon-reload
\`\`\`

- 이후에 정상적으로 서비스 실행

\`\`\`python
sudo systemctl start gunicorn && sudo systemctl start daphne
\`\`\``,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `- 서비스 설정 후에 변동사항 반영해주기`,
    },
  ],
}
