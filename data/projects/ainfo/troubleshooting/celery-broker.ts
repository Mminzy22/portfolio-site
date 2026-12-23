import type { TroubleshootingCase } from "@/types/case-study"

export const celeryBroker: TroubleshootingCase = {
  category: "BE",
  title: "Celery 브로커 연결 문제",
  problem: "비동기 작업을 요청하면 브로커에 연결할 수 없다는 오류가 났습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `레디스, 샐러리 워커 를 실행함

\`\`\`bash
redis-server
celery -A config worker --loglevel=info
\`\`\`

샐러리를 통해 비동기처리해야하는 요청을 보내니

아래와같은 에러가 나타남

![image.png](/images/projects/project1/trouble06.png)

브로커 서버에 접근할수 없다는 에러인데

현재 우리는 브로커서버로 redis 를 사용중이다

관련설정은 settings 에서 아래와같이 해둔 상태이다

\`\`\`python
# CELERY 관련설정 --> Redis 를 브로커로 설정
CELERY_BROKER_URL = f'redis://{REDIS_HOST}:{REDIS_PORT}/0'
CELERY_RESULT_BACKEND = f"redis://{REDIS_HOST}:{REDIS_PORT}/0"
# 메시지 직렬화 방식 설정
CELERY_ACCEPT_CONTENT = ['json']
CELERY_TASK_SERIALIZER = 'json'
\`\`\`

그리고 워커를 실행해보니

![image.png](/images/projects/project1/trouble06-2.png)

transport 부분을보면 \`redis://127.0.0.1:6379/0\` 로 연결이 잘된걸 볼수있다

에러메시지를 보고 예상 , 구글링, 지피티 등 예상가는 이유를 적어보자면

1. \`WinError 10061.\` 발생 원인 : \`ConnectionRefusedError\`로, 서버에 제대로 연결하지 못하였을 때 발생한다. 해결 방법 : **주로 서버의 ip주소나 port번호가 잘못 입력된 경우 또는 서버를 실행시키지 않은 경우 발생**한다.
어떤사람이 블로그에 써둔글이있길래 따라해보기로함 → 근데이거 좀 아닌거같음
같은 ide 에서 실행한다하면 안된다고 해서 redis 는 도커, 워커실행은 깃배시에서, runserver 는 vs코드에서 나눠서도 해봤다 → 실패 → 네트워크환경이 다르니 당연한가
2. 레디스 연결이 안되었나? → 웹소켓도 쓰는데 챗봇은 정상작동함
3. 자꾸 레디스문제라고 포트번호랑 호스트 바꿔보라길래 아래있는거 다해봄 → 안됨
    - f'redis://{REDIS_HOST}:{REDIS_PORT}/0'
    - f'redis://localhost:6379/0'
    - f"redis://{REDIS_HOST}:6379/0"
    - f'redis://localhost:{REDIS_PORT}/0'
    - f"redis://host.docker.internal:6379/0"
    
    \`\`\`python
    # CELERY 관련설정 --> Redis 를 브로커로 설정
    CELERY_BROKER_URL = f'redis://{REDIS_HOST}:{REDIS_PORT}/0'
    # CELERY_BROKER_URL = f'redis://{REDIS_HOST}:6379/0'
    # CELERY_BROKER_URL = f'redis://localhost:{REDIS_PORT}/0'
    CELERY_RESULT_BACKEND = f"redis://localhost:6379/0"
    CELERY_BROKER_URL = f"redis://host.docker.internal:6379/0"
    \`\`\`
    
    내가 관련설정을 잘못했나?? 싶어서 의심가는거 다해봄 → 안됨`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `샐러리 워커를 실행할때 프로세스 

\`\`\`python
celery -A config worker --loglevel=info
\`\`\`

이런식으로 실행을 했음

해당명령어의 의미는

- \`celery\`: \`Celery\` 를 쓰겟다는 기본 명령어
- \`-A config\` : \`-A\` 는 \`Celery\` 애플리케이션을 지정하는 옵션이고, \`config\` 는 \`Celery\` 애플리케이션이 정의된 모듈 → 우리 프로젝트이름이 \`config\` 이고 그안에 \`celery.py\` 를 정의해놔서 \`config\`
- \`woker\` : Celery 의 작업자를 시작하라는 명령
- \`--loglevel=info\` : 로그보기위해 넣어둔거

인데 알아보니까 Celery 의 프로세스 풀을 설정할수 있었음

윈도우 환경에서 안된다는 말이 있길래 관련해서 찾아보니

Celery 는 기본적으로 멀티프로세싱을 사용하여 작업을 병렬로 처리

그러나 윈도우 환경에서 멀티프로세싱은 자식프로세스를 생성하는 방식에서 문제를 일으킬 수 있음

그래서 프로세스 풀을 설정할수있으니 단일프로세스로 작업을 해서 이게 정상작동하면

→ 윈도우 환경이라 멀티프로세스 에서 문제가생겨 정상작동을 안하는거다

라고 예상할수있음

명령어 중에 \`—-pool=solo\` 라는 옵션이 있음 

\`\`\`python
celery -A config worker --loglevel=info --pool=solo
\`\`\`

이 명령어로하니 정상작동함

\`--pool=solo\`   :  이 명령어는 프로세스 풀을 솔로로 설정해 단일프로세스로 작업을 강제하는 옵션`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `일단 로컬에서 테스트하면서 개발해야하니 윈도우환경에선

\`\`\`python
celery -A config worker --loglevel=info --pool=solo
\`\`\`

해당 명령어로 테스트,

그후 배포환경은 리눅스환경이라 정상작동 할 것으로 기대`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `OS 환경에 따른 멀티프로세스 처리 방식에 의한 문제여서

재발할것은 없을것같음

이와비슷하게 운영체제로 인한 버그도 빈번하다고하니 이것저것 찾아보다가 안되면

“아! 내가 윈도우라 그런건가?”

이걸 항상 염두에 두고 개발해야겠다`,
    },
  ],
}
