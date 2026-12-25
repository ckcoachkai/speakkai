(()=>{var gn=new Map;function Me(s){for(let e of s.trim().split(`
`)){let t=e.indexOf("|");t>0&&gn.set(e.slice(0,t).trim(),e.slice(t+1).trim())}}Me(`
Record|录制
EDITED|校订
Highlight words|逐词高亮
Face detail|面部细节
Inspect face regions|查看面部局部数据
Numbers on the mesh match the charts. Lip gap, nose wing width and eye-to-cheek distances use the distance between outer eye corners as 100%. Lip press and pucker are model strengths. Cheek traces show the speaker’s left in purple and right in blue.|网格编号与图表一致。双唇间距、鼻翼间距和眼角至脸颊的距离以两侧外眼角之间的距离为 100%。抿唇与嘟唇表示模型强度。脸颊紫线代表说话者左侧，蓝线代表右侧。
The ear line connects two estimated pose landmarks. Head turns, hair, hands and perspective can hide or shift them. Gaps mean unavailable. These signals cannot measure nostril opening, breathing or feelings.|双耳倾角来自两个姿态关键点。转头、头发、手和拍摄角度都可能造成遮挡或偏移。空白表示数据不可用。这些数据无法测量鼻孔张开程度、呼吸情况或内心感受。
Transcribe whole take|转写整段
Transcribing locally|正在本机转写
Spoken words|跟读文本
Correct words|校订文本
Save words|保存文本
Speech language|录音语言
Draft version|文本版本
Text|文字
Start (s)|起点（秒）
End (s)|终点（秒）
Listen here|听这一段
Save new draft|另存新版本
Pick a word to adjust its text or time. Clear to omit it. Extra words share the interval and can be retimed in the next draft.|点选一个词，修改文字或时间。清空即可略去。可用空格补词，新增的词先共用这段时间，保存后可逐个微调。
New draft saved. Original kept.|已另存新版本，保留原稿。
Invalid edit times.|请检查起止时间，不能超出录像范围或与其他词重叠。
Invalid edits.|请至少保留一个词。
No words found. Listen to the original.|未识别出词语，请听原声。
No usable recording audio.|没有可用的录音。
Invalid word version.|文本版本不可用。
Local transcription failed. Original kept.|本机转写失败，已保留原录像。
Recording in use. Wait a few minutes before recovery.|录像正在使用中，请稍后再恢复。
Stop recording|停止录制
Recordings|录像库
Record a speech|录制演讲
CLEAN VIDEO  +  LIVE ANALYTICS|原始画面和实时分析
Length|时长
Continuous · up to 30 min|连续录制 · 最长 30 分钟
Record your camera and voice on this computer. A fresh take starts at zero.|在本机录制摄像头画面和声音。本次录制从零开始。
Use the workshop picture and its sound. No camera or microphone.|使用工作坊片段的画面和原声。不会打开摄像头或麦克风。
Record with microphone|开启麦克风并录制
Record with clip audio|录制画面和原声
Record without sound|仅录画面
The library keeps your original and readings. After recording, transcribe the whole take or export a 4K MP4. Live word review covers the first 90 s.|原片和分析数据保存在本机录像库。录制后可转写整段，也可导出 4K MP4。实时练习的初稿仅涵盖前 90 秒。
Saved recordings|已保存的录像
Load older|加载更早的录像
Saving in another window|正在另一个窗口处理
Save your edits or press Cancel before closing.|请先保存修改，或点“取消”放弃未保存的修改。
Original|原片
4K dashboard|4K 分析视频
Sound on|开启声音
Dashboard export|导出分析视频
New graphics at 4K. The original camera resolution is preserved.|图表以 4K 重新绘制，原片保留拍摄时的分辨率。
Export 4K MP4|导出 4K MP4
Cancel export|取消导出
Recover recording|恢复录像
Save 4K MP4|另存 4K MP4
Finished exports|已导出的视频
Save original|另存原片
Save analysis|保存分析数据
Local folder|本机文件夹
Discard…|移出录像库…
Move this recording and its exports to the Discarded folder?|将这段录像及导出文件移至“Discarded”文件夹？
Move to Discarded|移入回收文件夹
Keep|保留
Group & 3D|多人和三维
Champions|冠军对比
Hands lowered|双手放低
Wrists close|双腕靠拢
Both wrists up|双腕高于肩
Left wrist up|左腕高于肩
Right wrist up|右腕高于肩
Wide reach|双臂展开
Side reach|侧向伸展
Wrist span|双腕间距
Left reach|左臂伸展
Right reach|右臂伸展
Arm position|手臂位置
Screen left|偏向画面左侧
Screen right|偏向画面右侧
Near center|接近正面
With sound|有声
Video only|无声
Mirrored|镜像
REC · Sound|录制中 · 有声
REC · Video only|录制中 · 无声
Recording duration|录制时长
Recording locally. Stop recording to review and export.|正在本机录制。停止后即可回放和导出。
Saving…|保存中…
Rendering 4K|正在绘制 4K 画面
Finishing MP4|正在生成 MP4
Export canceled. Original kept.|已取消导出，原片已保留。
Saved on this computer|已保存至本机
Partial take. Check the ending before sharing.|录制中断，请先检查结尾。
Interrupted take. Recover it or save the available original.|录制中断。可尝试恢复录像或另存已有原片。
Voice was requested but no sound track was received.|未收到音轨，请检查麦克风并重新录制。
Reading local recordings…|正在读取本机录像…
No recordings yet. Choose Record to keep a speech.|暂无录像。点击“录制”即可保存演讲。
Local operation timed out.|本机处理超时。
The local recording service did not respond.|本机录制服务未响应。
Could not load the selected source.|无法载入所选画面。
Recording needs a current Chrome or Edge browser.|请使用较新的 Chrome 或 Edge 浏览器录制。
This browser cannot record the workshop. Try Chrome or Edge.|此浏览器无法录制演练片段。请使用 Chrome 或 Edge。
No usable video track. Check the source and retry.|未收到可用画面。请检查输入后重试。
No voice track. Retry with a microphone or choose video only.|未找到音轨。请检查麦克风或选择“仅录画面”。
Recording interrupted. The available take was kept.|录制中断，已保留录到的片段。
This recording is closed.|本次录制已结束。
The disk is falling behind. The saved portion is available.|硬盘写入较慢。已保存的片段仍可查看。
No captured video arrived.|未收到视频，请重新录制。
Could not save this take. Check disk space and try again.|保存失败。请检查硬盘空间后重试。
Not enough local space. Keep at least 1 GB free.|硬盘空间不足，请至少保留 1 GB。
Recording file unavailable.|录像文件无法读取。
Recording too short. The source was kept.|录制时间过短。已保留原片。
Invalid recording options.|请重新选择录制设置。
Tracking data unavailable.|暂时无法获取跟踪数据。
Invalid recording packet.|录制数据格式错误。
Incomplete recording packet.|录制数据不完整。
Another export is running.|已有视频正在导出。
Could not start the local renderer.|无法启动本机视频导出。
Export failed. The original is safe. Try again.|导出失败。已保留原片，可重试。
Recording unavailable. Finish the current take first.|请先结束当前录制。
Recording library unavailable.|无法打开录像库。
Wait for the recording to finish.|请先等待录制完成。
Finish the current recording or export first.|请先结束录制或导出。
Recording in use. Wait a minute before recovery.|录像正在使用中，请稍等一分钟再尝试恢复。
Recording time limit reached.|已达到录制时长上限。
Recording size limit reached.|已达到录像大小上限。
Recording packets arrived out of order.|视频数据顺序异常。
Unsupported camera format.|暂不支持此视频格式。
Invalid tracking data.|跟踪数据无效。
Invalid timestamp.|时间数据有误。
Tracking samples arrived out of order.|跟踪数据顺序异常。
Invalid duration.|录像时长有误。
Could not inspect this recording.|无法读取这段录像。
The timing game is fictional. Truth points decrease from 100 to zero as voice and movement peaks separate by 450 ms. It cannot detect a lie. Video frames and optional audio stay on this computer. Practice saves no media. Record keeps a local video, measurements and any draft words you choose to include.|计时游戏仅供娱乐。声音和动作峰值的间隔从 0 增加到 450 毫秒时，游戏分数从 100 降到 0。不能用它测谎。画面和声音只在本机处理。普通练习不保存影音，选择录制才会在本机保留录像、分析数据及可选的转写文字。
LIVE RECORDING|演讲录像
Rehearsal|演练
Camera|摄像头
`);Me(`
Live practice|实时练习
Speech so far|累计分析
Speaker and tracking|演讲者和跟踪标记
Finger shapes|手型
LIVE|实时练习
Ready|就绪
Preparing|准备中
Tracking|跟踪中
Rehearsing|演练中
Finished|已结束
Live Camera|实时练习
Take time|练习用时
Seconds remaining|剩余秒数
Elapsed time|已用时间
Length measured from the start of a fresh take|从本次练习开始计时
Take length|练习时长
10 seconds|10 秒
15 seconds|15 秒
Continuous|不限时
Start camera|开启摄像头
Start rehearsal|开始演练
Finish|结束本次
Restart take|重新开始
Reset the readings and start again with the same source|沿用当前画面来源，清零并重新开始
Mute|静音
Unmute|恢复声音
Camera off|关闭摄像头
Camera idle|摄像头已关
Corners up|嘴角上扬
Collection off|已停止采集
source paused|画面已暂停
Local draft ready|转写完成
Take log → Words|练习记录 → 转写
Draft ready|转写完成
first 90 seconds only|仅前 90 秒
Unsupported spoken language.|不支持所选语种。
Session idle|等待开始
Stop source|停止演练
Save take|保存报告
Camera and practice controls|摄像头和练习设置
Camera source|画面来源
Default camera|默认摄像头
Workshop clip|工作坊片段
Simulate denial|模拟权限被拒
Blank test|空白测试
Microphone|麦克风
Clip audio|片段音频
Clip audio off|片段音频已关
Enable Clip audio before starting|开始前可勾选片段音频
Workshop clip only · Camera and microphone stay off|仅使用演示片段，摄像头和麦克风均保持关闭
Simulated denial. Select Workshop clip to try again.|已模拟拒绝授权。选择“工作坊片段”后重试。
Turn on Clip audio before the next take to measure pauses.|下次开始前勾选片段音频，即可分析停顿。
Choose Clip audio and Word review before starting. The draft appears after Finish.|开始前勾选“片段音频”和“语音转写”。练习结束后可查看转写内容。
Word review|语音转写
Keep up to 90 seconds of sound in memory for a private local word pass after the take|仅在内存中保留前 90 秒音频，结束后在本机转写
Memory only · up to 90 seconds|仅存于内存，最多 90 秒
Local speech model unavailable|本机语音模型不可用
Preview framing|预览取景
Compact|近景
Wide|全景
Mirror|镜像
Practice|练习
Practice expression|练习表情
Free delivery|自由表达
Timing game|节奏游戏
Take log|练习记录
Help|帮助
Live measurements|实时数据
Unmarked speaker preview|演讲者原画面
Measured hands, finger opening, sweep and reach|手部形态、手指张开程度、移动幅度和伸展距离
Separate face mesh from 478 landmarks|由 478 个面部关键点绘制的独立网格
Inspect gesture history|查看手势记录
Inspect expression times|查看表情持续时间
Brief movements · —|短暂动作 · —
Inspect brief movements|查看短暂动作
Breath guide|换气提示
Breath guide on|已开启换气提示
GAME ONLY|仅供游戏
No cue|暂无同步信号
Mic off|麦克风已关
Movement + voice timing|动作与声音的时间差
Review and tag internal pauses|回看并标注句间或句内停顿
Choose a length, then start. Microphone is optional.|选择时长后开始。需要分析声音时，请勾选麦克风。
Save view|保存画面
Save the visible speaker and dashboard as one local PNG|将当前人物和数据面板一起保存为本地 PNG 图片
Save previous take|保存上一次报告
Tag pauses|标注停顿
Recording studio|录像分析
Close|关闭
Take measurements|本次练习数据
Expression|表情
Gestures|手势
Brief movements|短暂动作
Pauses|停顿
Words|转写
Practice guide|练习指南
One take at a time|每次练习单独计时
Choose 10 seconds, 15 seconds or Continuous. Time starts with the first live picture. Finish freezes the readings and disables the feeds. Restart take begins at zero on the same devices. Camera off releases them. Save take writes a local JSON report. Save view exports one dashboard image including the speaker. A restart keeps the last summary available until the next restart or page close.|选择 10 秒、15 秒或不限时。第一帧出现时开始计时。“结束本次”会暂停设备并定格数据。“重新开始”用同一设备从零计时。“关闭摄像头”会释放设备。报告以 JSON 格式保存在本机，保存的画面包含演讲者。重新开始后，可在下次重启或关闭页面前保存上一次报告。
Compact follows the face and visible hands. Wide shows the camera frame. Detection always uses the full image. Mirror changes the preview and the dashboard export. The saved original stays unchanged. Choose a camera after the first permission grant. Turn the camera off to change devices or the microphone.|近景会跟随脸和画面中的手，全景显示完整取景。检测始终使用全画面。镜像会改变预览和导出面板的方向，保留的原始录像不变。首次授权后可选摄像头。切换设备或更改麦克风设置前，先关闭摄像头。
Expression practice|表情练习
The gold mesh uses 478 tracked face landmarks. Choose a stage expression and follow the physical prompts. A match means your visible movements resemble the recipe. The labels describe performance cues. They cannot tell how someone feels. Speech, angle and glasses can shift the result.|金色网格根据 478 个面部关键点绘制。选一个舞台表情，按提示练习。匹配表示可见动作符合该表情的练习要点。说话、角度和眼镜都会影响结果，不能由此判断真实感受。
The three lines show movement strength over six seconds. Free delivery follows corner lift, brow lift and eye narrowing. Choosing a practice pose changes the lines to its main cues. The ring divides stable expression time, excluding unavailable views. Select it for all labels, onset times and durations. A seven-category estimate is kept separately in the take log. A raised lip and tightened lids help distinguish Disgust from a pressed-lip, lowered-brow Anger pose.|三条曲线显示最近六秒的动作强度。自由表达时跟踪嘴角上扬、抬眉和眯眼。选择练习表情后，曲线会切换到对应的关键动作。圆环只统计能看清表情的时间。点击后可查看全部类别、起止时间和时长。练习记录会另列七类模型的估计。练习“厌恶”时可提起上唇、收紧眼睑，练习“愤怒”时可压低眉毛、抿紧嘴唇。
Brief movements are sampled changes with a return toward a nearby baseline. A normal camera can miss short events. Blinking, articulation and head movement can look similar.|短暂动作指在几帧内出现变化后又回到先前状态附近。普通摄像头可能漏掉很短的动作。眨眼、发音和转头也会产生类似变化。
Hands and distance|手势与距离
Each shaped hand connects 21 measured joints. Side labels assume an unmirrored camera signal. Opening is the distance from thumb to little finger in palm widths. Sweep is recent palm travel across the picture. Reach is distance from nose to palm. Span is the distance between two palms. All three use visible face widths.|每只手由 21 个关键点绘成。左右手判断以摄像头原始画面未镜像为前提。张开度表示拇指和小指间距，以掌宽计。移动幅度、鼻尖到掌心的距离、双掌间距都以画面中的脸宽计。
Rehearse half a face width, one width, then two widths, leaving your eyes clear. The finger gap is the projected distance between two fingertips on a 112 px high picture. This is a small-screen check. Actual visibility also depends on audience distance. A cropped or turned hand can interrupt a hold.|从半个脸宽开始，逐步练到一个、两个脸宽，注意别挡住眼睛。指尖间距按画面高度 112 像素折算，可用来检查小屏上的辨识度。现场效果也取决于观众距离。手超出画面或侧转时，计时可能中断。
Voice and breath|声音与换气
Power is recorded level in dBFS. Pitch appears in Hz on periodic sound. Pace counts voiced accents per second across three seconds. Pauses require at least 0.30 s of quiet between supported speech sounds. Their share uses measured audio only. A live quiet stretch becomes a pause only if speech resumes.|音量以 dBFS 表示录音电平。检测到周期性声音时，以赫兹显示音高。节奏统计最近三秒每秒出现的声音重拍。再次说话后，前后有发声且持续至少 0.30 秒的安静时段才计为停顿。占比只按有效音频时长计算。
Tap a pause to describe it yourself. Optional Word review keeps up to 90 seconds of sound in memory for local processing after Finish. Draft punctuation and pitch suggest places to check. Only your tag describes whether you meant to pause or breathe.|点击停顿手动标注。勾选语音转写后，系统会在内存中保留前 90 秒音频，结束时在本机处理。转写标点与音高只提示值得回看的位置。是否有意停顿或换气，由你自己标注。
Breath guide repeats a four-second speaking prompt and one second for a comfortable reset. Use your own rhythm. The app does not measure breathing.|换气提示按说四秒、放松调整一秒循环。请按自己的节奏来，程序不测量呼吸。
Local controls|本机与隐私
`);Me(`
Neutral|自然
Smile|微笑
Surprise|惊讶
Anger|愤怒
Disgust|厌恶
Fear|害怕
Sadness|悲伤
Delight|欣喜
Amusement|忍俊不禁
Laughter|大笑
Wry smile|歪嘴笑
Suppressed smile|忍笑
Worried smile|担忧的笑
Playful wink|俏皮眨眼
Relief|如释重负
Awe|惊叹
Alarm|惊慌
Disbelief|难以置信
Doubt|疑惑
Concern|忧虑
Frustration|懊恼
Grimace|龇牙皱脸
Skepticism|将信将疑
Disapproval|不赞同
Pout|噘嘴
Exasperation|无奈
Mock outrage|佯怒
Sly grin|狡黠的笑
Tensed grin|紧绷的笑
Puffed cheeks|鼓腮
Mixed|混合表情
Brows knit|皱眉
Wink|眨一只眼
Eyes closed|闭眼
Brows up|抬眉
Rounded lips|圆唇
Lips pressed|抿嘴
Eyes narrow|眯眼
Mouth open|张嘴
Parted lips|双唇微张
Eyes wide|睁大眼
Lift lip corners|嘴角上扬
Widen smile|笑得再开一些
Lift brows|抬起眉毛
Raise inner brows|抬高眉头
Draw brows together|眉头向中间靠拢
Narrow eyes|稍微眯眼
Open eyes wider|把眼睛睁大些
Close eyes|闭上眼睛
Close one eye|闭上一只眼
Part lips|双唇微微分开
Lower jaw|下巴放低
Close mouth|合上嘴
Firm lips|收紧嘴唇
Press lips|抿紧嘴唇
Round lips|把嘴唇收圆
Raise upper lip|提起上唇
Lift one side of lip|单侧上唇抬高
Lower corners|嘴角下压
Stretch lips sideways|嘴唇向两边拉开
Pull one corner|拉起一侧嘴角
Lift one brow|挑起一侧眉毛
Puff cheeks|鼓起脸颊
Relax corners|放松嘴角
Relax brow and eyes|放松眉眼
Hold this pose|保持这个表情
Broad smile|笑容幅度
Inner brows|眉头上抬
Brow knit|眉头收紧
Lids shut|闭眼程度
Lips apart|双唇分开
Jaw open|下颌张开
Mouth shut|合嘴
Lip press|抿嘴
Lip rounding|圆唇
Upper lip|上唇上提
One lip up|单侧提唇
Corners down|嘴角下压
Lip stretch|嘴唇横拉
One corner|单侧嘴角
One brow|挑眉
Cheeks|鼓腮
Relaxed lips|嘴唇放松
Relaxed eyes|眉眼放松
`);Me(`
TRACKED TIME|有效跟踪时长
EXPRESSION|表情
CURRENT|当前
Current hold|持续时间
RECENT|最近记录
RECENT · View all|最近记录 · 查看全部
MOVEMENT STRENGTH|动作强度
No measured time yet|暂无有效时长
Start – end|开始 – 结束
Held|时长
Now|现在
Partial view|部分遮挡
No reading|暂无读数
No signal|暂无信号
BACK ROW|后排视角
112 px high|画面高 112 像素
Full picture|完整画面
Ready for a take|准备好就可以开始
HANDS|手部
No hand tracked|未跟踪到手
No hand|未检测到手
Raise a hand|抬手入镜
Waiting|等待中
Moving|移动中
Sweep|移动幅度
Reach|伸展距离
Opening|张开度
Span|双手间距
Finger gap|指尖间距
FACE|面部
No face tracked|未跟踪到面部
One face at a time|请单人入镜
Check face visibility|请确认面部清晰可见
GESTURE HISTORY|手势记录
In frame|完整入镜
No sustained gesture yet|暂无稳定手势
NEXT TAKE|下次试试
Start with hands in the frame|开始时双手放在镜头范围内
Power|音量
Pitch|音高
Pace|节奏
Pause|停顿
INTERNAL PAUSES|发言中的停顿
Of measured audio|按有效音频计算
Waiting for audio|等待音频
Count|次数
Total|总时长
Share|占比
No internal pause yet|暂无停顿
Turn on Mic before starting|开始前可勾选麦克风
Power · Pitch · Pace · Pause|音量 · 音高 · 节奏 · 停顿
Listening|正在听
Audio unavailable|暂无音频
LIVE CAMERA|实时练习
REHEARSAL|演练
WORKSHOP REPLAY|工作坊回放
PRACTICE|练习
DRAFT|转写
GESTURE + WORD|手势与用词
Forearms overlap|前臂在画面中交叉
Wrists near chest|手腕靠近胸前
Arms apart|双臂分开
Near edge|靠近画面边缘
Turn palm forward|掌心转向镜头
Index point|伸出食指
Two fingers|伸出两指
Three fingers|伸出三指
Open hand|手掌张开
Curled fingers|手指弯曲
Hand raised|举手
Hands together|双手靠拢
Open frame|双掌展开
Two hands|双手入镜
Keep the gesture beside your face|手势放在脸旁，别挡住面部
Step back to include your fingertips|后退一点，让指尖完整入镜
Compare crossed and open forearms|比较前臂交叉和打开时的效果
Try one beat farther from your chest|下一个重拍时，双手离胸口远一点
Lift one hand into view|抬起一只手，让它入镜
Frame the idea one face width apart|试着让双手相距一个脸宽
Try a two-width frame|双手拉开两个脸宽
Hold this wide frame through the word|保持这个宽度，说完关键词
Hold this spacing through the word|保持这个间距，说完关键词
Open the V a little wider|两指再分开一些
Keep the index still for one beat|食指保持一拍不动
Compare this with an open hand|试试展开手掌，比较效果
Try half a face width|先移动半个脸宽
Stretch to one face width|试着扩大到一个脸宽
Try a two-width sweep|试着移动两个脸宽
Hold the endpoint for one beat|动作结束时停一拍
Keep the full gesture in view|让手势完整入镜
One speaker at a time|请单人入镜
Right|右手
Left|左手
Brow dip|眉毛下压
Brow lift|抬眉
Eyes widen|睁眼
Lids narrow|眼睑收窄
Mouth closes|合嘴
Mouth opens|张嘴
Corners lower|嘴角下降
Corners lift|嘴角上扬
Lips narrow|嘴唇收窄
Lips widen|嘴唇拉宽
Brows even out|眉毛恢复对称
Uneven brows|眉毛高低变化
Check blink and glasses|留意眨眼和镜片影响
Check articulation|留意发音口型
Check head motion|留意头部动作
Unmarked|未标注
Deliberate|有意停顿
Hesitation|犹豫
Breath|换气
Check phrase|回看语句
Falling pitch|音高下降
Rising pitch|音高上升
Level pitch|音高平稳
Possible sentence break|可能在句末
Possible phrase break|可能在短语之间
Inside a phrase?|停在短语中间了吗？
Possible pitch ending|句末音高可能回落
No supported expression yet. Face the camera and keep your mouth and eyes visible.|暂时无法判断表情。请面向镜头，保持眼睛和嘴部清晰可见。
Keep a clear hand shape for three consecutive tracked samples.|保持手势清晰，连续跟踪三次后会显示记录。
No brief return to baseline detected. Check lighting and keep your head steady.|没有检测到短暂变化后恢复的动作。请检查光线，尽量保持头部稳定。
Turn on Microphone before the next take to measure pauses.|下次开始前勾选麦克风，即可分析停顿。
Try a comfortable breath before the next idea.|下一个观点开始前，自然换一口气。
Try repeating this gap deliberately.|有意重复一次同样长的停顿，比较效果。
Listening locally…|正在本机转写…
Choose Microphone and Word review before starting. The draft appears after Finish.|开始前勾选“麦克风”和“语音转写”。练习结束后可查看转写内容。
Local draft · word times are approximate|本机转写 · 词语时间为估计值
Local draft · first 90 seconds · approximate times|本机转写 · 仅前 90 秒 · 时间为估计值
Showing the latest 100 entries. Save the take for the full log.|此处显示最近 100 条。保存报告可查看全部记录。
Loading local tracking…|正在加载本机跟踪模型…
Finish freezes the readings. Restart take begins at zero.|“结束本次”定格数据，“重新开始”从零计时。
Matching words locally…|正在本机对齐转写…
Collection off · source paused|已停止采集，画面已暂停
Source released|设备已释放
Local draft ready · Take log → Words|转写完成 · 练习记录 → 转写
Save or start again|保存或重新开始
Preparing…|正在准备…
Source off|设备已关闭
Waiting for tracking|等待跟踪
Starting|正在启动
Local JSON prepared · includes measurements and any draft words|本地 JSON 报告已生成，包含测量数据和可用的转写文字
Word review is limited to 90 seconds|语音转写限前 90 秒
No supported words or audio gap|未识别到词语或音频有中断
No local words found|未识别到词语
Draft ready · first 90 seconds only|转写完成 · 仅前 90 秒
Word review canceled|已取消转写
Word review unavailable|转写不可用
Permission denied. Check the camera and microphone permissions, or start without the microphone.|未获授权。请检查浏览器的摄像头和麦克风权限，或关闭麦克风再试。
Camera busy. Close any other app using it, then try again.|摄像头正被占用。请关闭占用它的应用后重试。
Camera or microphone unavailable. Choose another source.|摄像头或麦克风不可用，请选择其他设备。
Source unavailable. Try again.|设备不可用，请重试。
Audio is unavailable in this browser. Start without the microphone.|此浏览器不支持音频分析，请先关闭麦克风再开始。
This browser cannot measure audio. Try without the microphone.|此浏览器暂时无法分析音频，请关闭麦克风后重试。
Camera unavailable. Open the local launcher in a current browser.|摄像头不可用。请使用新版浏览器打开本机启动链接。
Device disconnected. Reconnect and start again.|设备已断开，请重新连接后再开始。
Could not play the local rehearsal.|无法播放本机演练片段。
No new pictures. Check the source and start again.|画面已停止更新，请检查设备后重新开始。
Local service unavailable. Reopen Live practice.|本机服务不可用，请重新打开实时练习。
Local service unavailable.|本机服务不可用。
Another take is open. Finish it first.|另一次练习仍在运行，请先结束。
Tracking session closed. Start a new take.|跟踪已停止，请重新开始。
Invalid sample.|无效采样。
One frame at a time.|请等待上一帧处理完成。
Worker stopped|跟踪进程已停止
Local operation failed. Check media and free space.|本机操作未完成，请检查媒体文件和可用空间。
Local speech model missing.|缺少本机语音模型。
Another phrase review is still finishing.|上一次转写仍在处理中。
Language|界面语言
Spoken language|识别语种
Auto|自动识别
English audio|英语
Mandarin audio|普通话
`);Me(`
LOCAL ONLY|仅在本机
Live Camera →|实时练习 →
Try example|查看示例
＋ Open media|＋ 打开音视频
DELIVERY REVIEW|演讲回看
What stands out|说话时，
when you speak?|哪些细节最突出？
Choose a recording to replay changes in voice, expression and movement alongside the words.|选择一段录音或视频，对照说话内容，回看声音、表情和动作的变化。
Choose a recording|选择音视频
Watch the example →|观看示例 →
Use a single speaker and a continuous shot. Up to 4 GB and 60 minutes. Your playback copy, transcript and reports stay in the local runs folder until you delete them.|建议选用单人连续镜头，文件不超过 4 GB、时长不超过 60 分钟。回放副本、转写和报告保存在本机 runs 文件夹中，可自行删除。
Angles CSV|角度 CSV
Landmark geometry|关键点与角度
Audio recording|音频
Face|面部
Body|身体
Hands|手部
Angles|角度
Trails|轨迹
Hide all|全部隐藏
Show all|全部显示
Play|播放
Back one review frame|后退一帧
Forward one review frame|前进一帧
Playback speed|播放速度
Seek|跳转时间
Level|电平
Compare with a script or phrase|与讲稿或短句对比
Paste a short phrase with several surrounding words, or select a local UTF-8 script. Phrase mode searches the draft near this cue first when matches tie.|粘贴带有少量上下文的短句，或选择本机 UTF-8 文本。多个位置相似时，优先匹配当前时刻附近的句子。
Reference text|参考文本
Enter the intended wording|输入原本想说的话
Reference scope|对比范围
Short phrase|短句
Whole script|整篇讲稿
Load TXT|导入 TXT
Compare|对比
What did you hear?|你听到了什么？
Say the words back before revealing the draft.|先复述听到的内容，再查看转写。
Listen|试听
Reveal words|显示词语
Check context, stress and sounds at normal speed. A wording difference alone cannot establish a pronunciation error.|用正常语速听上下文、重音和发音。用词不同本身不能说明发音有误。
Word replay|逐词回放
Hide text|隐藏文字
Show text|显示文字
Automatic draft · Tap a word to hear it in context at half speed. Check sounds and stress by ear.|自动转写 · 点击词语，以半速听前后文，再核对发音和重音。
Coaching moments|点评时刻
Show moments|查看时刻
Words & delivery|用词与表达
Play line|播放整句
Replay|回放
Inspect 30 fps|逐帧检查 · 30 帧/秒
Save MP4 ↓|保存 MP4 ↓
Overlay MOV ↓|透明叠层 MOV ↓
Motion study|动作观察
Signal coverage & measures|跟踪覆盖率与测量值
Before giving feedback|点评前须知
Eye and shoulder angles measure line tilt in the image, positive clockwise. Elbow angles use the projected arm joints. Gold trails show up to 0.8 s. Points between samples are estimated, hand points use the nearest sample. Speed includes camera motion and tracking jitter. MP4 exports include enabled layers.|眼线和肩线角度按画面倾斜度计算，顺时针为正。肘部角度根据画面中的关节位置计算。金色轨迹最长 0.8 秒。相邻采样间的位置为估计值，手部使用最近的采样。速度可能受运镜和跟踪抖动影响。导出的 MP4 包含已开启的图层。
Speech dashboard|演讲数据面板
Start|起点
Length|时长
s|秒
Use cue|使用当前片段
Choose up to 20 seconds.|选择不超过 20 秒的片段。
Tracked face and gesture dashboard|面部与手势跟踪面板
Play window|播放片段
Dashboard seek|面板播放位置
Coaching view|点评视图
Dashboard file|面板导出格式
1080p dashboard|1080p 数据面板
4K graphics + video|4K 图形与视频
Transparent panel MOV|透明数据面板 MOV
Mesh only MOV|仅网格 MOV
Save export ↓|导出文件 ↓
View|视图
Side analysis|侧边分析
Self-awareness|自我观察
Bluff game · timing only|真假游戏 · 仅按节奏计分
Expression history|表情记录
Action log ↓|动作记录 ↓
Brief facial actions · slow replay|短暂面部动作 · 慢速回放
Short changes can come from speech sounds, blinks or a change of angle. These are review cues only.|短暂变化可能来自发音、眨眼或角度改变，仅供回看。
Expression intervals · click to replay|表情时段 · 点击回放
How to read these signals|如何看懂这些数据
Try three sweeps beside your shoulder. Start with half a face width, then one, then two. Keep your mouth clear and compare the small picture.|在肩旁试三次手势。先移动半个脸宽，再到一个、两个脸宽。避免挡住嘴，比较小画面里的效果。
Outside dashboard window. Select Speech dashboard to return.|已超出片段范围。点击“演讲数据面板”返回。
Select a coaching moment first.|请先选择一个点评时刻。
Press Speech dashboard to scan this cue.|点击“演讲数据面板”分析这个片段。
Enter a valid start and up to 20 seconds.|请设置有效的起点和时长，最长 20 秒。
Tracking each frame locally…|正在本机逐帧跟踪…
No supported brief changes in this window.|片段中未检测到可靠的短暂变化。
Rendering locally…|正在本机渲染…
Highlights|重点时刻
Strength|亮点
Eyes|眼部
Voice|声音
No nearby sample|附近没有采样
Session unavailable. Reopen Speaker Lens.|会话已失效，请重新打开 Speaker Lens。
Reading your recording locally…|正在本机读取音视频…
Session expired.|会话已过期。
Sampled landmarks · Depth is approximate. Use the player for single-frame inspection. Missing points are unknown.|关键点采样 · 深度是估计值。可用播放器逐帧检查。未跟踪到的点没有读数。
No video track.|没有视频轨。
No moments detected. Check signal coverage below and review the recording manually.|未找到可用的点评时刻。请查看下方覆盖率，并手动回放。
30 fps active|已开启 30 帧/秒
Use a shorter UTF-8 text file.|请选择更短的 UTF-8 文本。
Could not read UTF-8 text. Paste the phrase instead.|无法读取 UTF-8 文本，请直接粘贴短句。
Aligned wording|措辞一致
No matching word|没有对应词语
Playback unavailable. Try the saved media in a browser with H.264 and AAC support.|无法播放。请用支持 H.264 和 AAC 的浏览器打开本机媒体文件。
Sampling…|正在采样…
Try again|重试
Rendering…|正在渲染…
Saving…|正在保存…
Cannot play this copy. Check H.264/AAC support or open the saved media locally.|无法播放副本。请检查 H.264 和 AAC 支持，或在本机打开已保存的媒体。
Reset|复位
No visible landmarks at this time|当前没有可见关键点
No motion samples in this recording|录制中没有动作采样
Only visible, tracked points are shown.|仅显示跟踪到的可见关键点。
Drag to rotate · Depth is approximate|拖动旋转 · 深度为估计值
Camera view · 2D|摄像头视角 · 二维
No nearby timed words. Replay the original and ask the speaker for the intended line.|附近没有带时间的转写。请回放原音，询问演讲者原本想说什么。
No qualifying visual change.|没有明显的视觉变化。
No qualifying vocal change.|没有明显的声音变化。
Candidates only. Draft errors, names, numbers, accent, code-switching or a changed script may explain differences. Missing words use nearby timing. Verify by ear before coaching pronunciation.|仅提示值得回听的位置。转写误差、人名、数字、口音、中英切换或改稿都可能造成差异。缺词使用附近时间。点评发音前请先核对原音。
Enter a reference phrase or script.|请输入参考短句或讲稿。
No timed draft available. Listen manually.|没有带时间的转写，请直接回听。
Use a shorter script, under 50,000 characters.|请使用少于 50,000 字符的讲稿。
No comparable words.|没有可对比的词语。
Use a shorter reference or recording.|请缩短参考文本或录音。
Possible omission|可能漏词
Extra draft word|转写可能多出词语
Possible substitution|可能换词
Too few matching words to locate this reliably. Include several surrounding words or check the language.|匹配词太少，无法可靠定位。请加入上下文或核对语言。
Review the candidate differences by ear.|请回听并核对可能的差异。
No wording differences found in this alignment. Pronunciation remains unverified.|本次对齐未发现用词差异，发音仍需回听核对。
Listen blind →|先盲听 →
`);Me(`
Speech review|演讲回顾
BRIEF|短暂动作
VOICE  /  EXPRESSION  /  GESTURE|声音  /  表情  /  手势
HAND OVERLAP|手部遮挡
FACE TRACKED|已跟踪面部
MULTIPLE FACES|检测到多张脸
FACE UNAVAILABLE|未检测到面部
SOURCE TIME|原片时间
FACIAL MOVEMENT|面部动作
LAST 3 SECONDS|最近 3 秒
Brows|眉部
Eye opening|睁眼幅度
Mouth opening|张口幅度
NO SINGLE FACE|请单人入镜
FACE GEOMETRY|面部网格
NO HAND|未检测到手
SMALL VIEW|小画面
FINGER EXTENSION|手指伸展
Index|食指
2 fingers|两指
Middle|中指
Ring|无名指
Little|小指
OUT|伸出
TRACKED SHAPE|跟踪到的形态
Expression signals|表情信号
RANGE %|相对幅度 %
Range in this shot  /  5th–95th pct.|本镜头相对范围  /  第 5 至 95 百分位
SCORE|匹配度
View limited|视野受限
Brow height|眉毛高度
Lip corner lift|嘴角上扬
Mouth width|嘴部宽度
Brow difference|眉毛高度差
Thumb–pinky span|拇指和小指间距
Gesture range|手势幅度
No hand tracked|未跟踪到手
Two-hand span|双手间距
Thumb to pinky|拇指到小指
Sweep  /  last 1 s|移动幅度 / 最近 1 秒
Forearms|前臂
Move beside face|把手移到脸旁
Step back|往后退一步
Try open arms|试试打开双臂
Hold this spacing|保持这个间距
Widen the V|两指再分开一些
Hold through the word|保持手势，说完这个词
Sweep ½ face width|移动半个脸宽
Sweep 1 face width|移动一个脸宽
Hold the finish|到位后停一拍
Include both elbows|让两个手肘都入镜
RETAKE|再练一次
MOVEMENT  /  3 s|动作  /  最近 3 秒
Hand|手部
Head|头部
BLUFF GAME|真假游戏
TIMING POINTS|节奏得分
FACE POINTS|面部关键点
MESH EDGES|网格连线
End of draft|转写结束
No timed words|暂无带时间的转写
SIGNALS|动作信号
POWER|音量
PITCH|音高
PACE|节奏
PAUSE|停顿
QUIET|安静时长
EXPRESSION HISTORY|表情记录
Model scores  /  0 – 100%|模型得分  /  0 – 100%
Last 6 s|最近 6 秒
Waiting for a clear face|请让面部清晰入镜
Share of tracked time|有效时长占比
tracked|有效跟踪
Recent intervals|最近时段
Start – end  /  seconds|起止时间 / 秒
Unavailable|无法判断
Anger-like|愤怒
Disgust-like|厌恶
Fear-like|害怕
Smile-like|微笑
Neutral-like|自然
Sad-like|悲伤
Surprise-like|惊讶
Brows lower|压眉
Brows lift|抬眉
Two fingers out|伸出两指
Index extended|伸出食指
Hand accelerates|手部加速
Mouth widens|嘴唇横向拉宽
Mouth narrows|嘴唇收窄
Between changes|动作间歇
Brows raised|抬眉
Eyes narrowing|眼睛收窄
Brows lowered|压眉
Brows up · eyes wide|抬眉、睁眼
Lip corners raised|嘴角上扬
Smile-like shape|微笑口型
Lips together|双唇闭合
Mouth widened|唇幅变宽
Pitch rise to replay|回听音高上扬
Pitch fall to replay|回听音高下降
Listen for the word that stands out. Try the same contrast on the key word of another line.|听听哪个词最突出，再把同样的音高变化用到下一句的关键词上。
Try looking up before the phrase and again at the end. Which version makes it easier to follow the thought?|分别试试在短语开始前和结束时抬头，哪一种更容易让听众跟上你的思路？
Iris position shifts|虹膜位置变化
Check the camera and notes. Try looking up before the key phrase.|检查镜头和讲稿的位置。试试在说关键词前抬头。
Head angle shifts|头部角度变化
Try turning on a phrase boundary. Does it help the audience follow the transition?|试试在短语之间转头，听众会更容易理解过渡吗？
Steady forward framing|稳定朝前
Check whether this steady moment gives a key line room to land. Try it again on the closing phrase.|看看这个稳定的姿势是否让重点更突出，再用结尾句试一次。
Mouth opening changes|张口幅度变化
Listen for the vowel at this point. Replay once muted to compare the visible emphasis.|先听这里的元音，再静音回放，对比画面中的强调。
Watch the mouth movement silently, then listen for the vowel. Does the change coincide with the emphasis you intended? Try the line once with a longer vowel.|先静音看口型，再听元音。变化是否落在你想强调的位置？试试稍微延长元音再说一次。
Pronunciation replay|发音回听
Listen slowly, then at normal speed. Can a listener identify the word in context? Compare stress and sounds with a trusted example.|先慢速再正常回放。听众能根据上下文辨认这个词吗？对照可靠范例，比较重音和发音。
Sound fell below the local threshold. Listen to both sides of the gap.|录音电平低于局部阈值。请听停顿前后的内容。
Does this break give the previous idea time to land? Record the line with a shorter and a longer pause.|这个停顿能让听众消化前一个观点吗？分别用短停顿和长停顿再录一次。
Check the hand framing|检查手势取景
Hand landmarks appear in six consecutive samples and touch the frame edge in at least one.|连续六次跟踪到手，其中至少一次靠近画面边缘。
Replay the gesture. Would a wider shot make the movement easier to see?|回放这个手势。镜头再宽一些，是否更容易看清？
Shoulder position shifts|肩部位置变化
Compare a planted delivery with a deliberate step on the transition.|试试站定表达，再试着在过渡处迈一步，比较两种效果。
Pitch coverage|音高有效率
Share of 50 ms frames with periodic sound from about 64 to 533 Hz. Music and room noise may interfere.|统计每 50 毫秒内约 64 至 533 赫兹周期性声音的覆盖率。音乐和环境噪声可能影响结果。
Recorded level|录音电平
Middle 80% of periodic frames. Microphone distance and automatic gain can change the recorded level.|取周期性声音中间 80% 的范围。麦克风距离和自动增益会影响电平。
Pitch span|音高范围
Quiet gaps|静音间隔
Face tracked|面部跟踪率
Shoulders tracked|双肩跟踪率
Hands tracked|手部跟踪率
Iris usable|虹膜可测率
Hand points require three consecutive matched samples. Brief real gestures may be missed. Pose wrists are separate estimates.|手部关键点需要连续匹配三次，短暂的手势可能漏掉。手腕位置来自另一组姿态估计。
Single-speaker estimates at up to 8 samples/s. Cuts, zoom, occlusion and lighting can mimic changes. Short events may be missed.|按单人画面每秒最多采样 8 次。切镜、变焦、遮挡和光线变化都会影响结果，短暂动作可能漏掉。
One usable face.|单人面部清晰。
Both shoulders visible.|双肩可见。
At least one hand in a continuous run of 3+ samples. Brief or off-frame hands are unknown.|至少一只手连续跟踪到三次。短暂入镜或画外手势无法判断。
Both eyes pass geometry checks. This cannot measure eye contact.|双眼关键点符合测量条件，无法据此判断是否与观众对视。
Reading media|正在读取媒体
Reading media…|正在读取媒体…
Listening for pauses, pitch and words…|正在分析停顿、音高和词语…
Another clip is being analyzed. Please wait.|正在分析另一段录制，请稍候。
Another local job is in progress.|本机正在处理另一个任务，请稍候。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|未指定已保存的记录。
Invalid dashboard window.|面板时间范围无效。
`);var Q=s=>gn.get(s)??is.get(s.toUpperCase())??s,ye=s=>s.replace(/(-?[\d.]+|—)\s+(ms|s|faces|palms|beats\/s|px|wpm|Hz|frames|samples|fps|semitones)(?!\w)/g,(e,t,n)=>t+" "+{ms:"毫秒",s:"秒",faces:"个脸宽",palms:"个掌宽","beats/s":"重拍/秒",px:"像素",wpm:"词/分钟",Hz:"赫兹",frames:"帧",samples:"次采样",fps:"帧/秒",semitones:"半音"}[n]);function hi(s){if(/^\d\d:\d\d\.\d{2}\s+·\s+/.test(s))return s.replace(/^(\d\d:\d\d\.\d{2})\s+·\s+(.+)$/,(t,n,i)=>n+" · "+Be(i));let e=Q(s);if(e!==s)return e;if(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/.test(s)){let[,t,n]=s.match(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/);if(Q(t)!==t)return Q(t)+" "+ye(n)}if(/^[\d.]+ s\s{2,}[A-Za-z]/.test(s)){let[,t,n]=s.match(/^([\d.]+ s)\s+(.+)$/);if(Q(n)!==n)return ye(t)+"  "+Q(n)}if(/^[\d.]+ s face tracked$/.test(s))return ye(s.replace(" face tracked"," 面部有效"));if(/^[\d.]+ s unavailable$/.test(s))return ye(s.replace(" unavailable"," 无法跟踪"));if(/^BRIEF\s+\//.test(s))return s.replace("BRIEF","短暂动作");if(/^Place MOV frame 0 at /.test(s)){let t=s.match(/at ([\d.]+) s .*?\(frame (\d+) at 30 fps\)\. End before ([\d.]+) s/);if(t)return"将 MOV 的第 0 帧对齐原片 "+t[1]+" 秒处（30 帧/秒，第 "+t[2]+" 帧），到 "+t[3]+" 秒前结束。按原片显示方向等比缩放，使用直通 Alpha 和正常混合模式。变帧率或低帧率视频请核对同步。"}return/^Enable a visible Face, Body or Hands layer and try again\. /.test(s)?"请开启面部、身体或手部图层后重试。"+Q(s.slice(s.indexOf(". ")+2)):/^Review the candidate differences by ear\. \d+ to replay\.$/.test(s)?"请回听核对 "+s.match(/\d+/)[0]+" 处可能的措辞差异。":/^Eight draft words in /.test(s)?"转写中的 8 个词用时 "+(s.match(/[\d.]+ s/)?.[0]??"").replace("s","秒")+"，仅为局部估计。":/\. Drag or use arrow keys to rotate\.$/.test(s)?Be(s.split(". Drag")[0])+"。拖动或使用方向键旋转。":/ in 2D\.$/.test(s)?Be(s.replace(" in 2D.",""))+" · 二维":/^Each relative geometry bar/.test(s)?"百分比按当前镜头中第 5 至 95 百分位的变化范围计算，超出时按边界值显示。变化太小、遮挡、侧脸或采样不足时留空。模型得分仅供比较。切镜、镜头移动和说话口型都可能影响结果。转写可能有误。节奏游戏只按动作和声音的时间差计分，不能判断情绪、意图或真假。":/^One speaker in a continuous shot/.test(s)?"建议使用单人连续镜头。请核对原片中的剪辑、其他人声、噪声、光线、取景与跟踪中断。转写和词语时间可能有误。无法据此判断真实情绪、意图、诚实程度或自我认知。":/^Lip corners relative to mouth center/.test(s)?"校正眼线倾斜后，嘴角相对唇部中心的高度变化为双眼中心距的 "+(s.match(/-?\d+% → -?\d+%/)?.[0]??"—")+"。发音也会改变口型。":/^Draft target /.test(s)?"转写中的词语 "+(s.match(/“.*”/)?.[0]??"")+"。识别结果不能判断发音是否准确。":/^Whisper draft \(/.test(s)?"Whisper 自动转写"+(s.match(/\([^)]*\)/)?.[0]??"").replace("(en)","（英语）").replace("(zh)","（中文）")+"。请核对原音和时间，尤其注意人名、口音和语种切换。多人的声音合并处理。":/^Hand landmarks reach the edge/.test(s)?"有 "+s.match(/\d+/)?.[0]+" 次采样的手部关键点靠近画面边缘。指尖位置可能有误，移动统计不含出画的手腕。":/^Share of 50 ms/.test(s)?"统计每 50 毫秒检测到周期性声音的覆盖率。音乐和环境噪声可能影响结果。":/^Sample [\d.]+ s/.test(s)?s.replace("Sample ","采样 ").replace(" s"," 秒").replace("Speed unavailable","无法测量速度").replace("nose","鼻尖").replace("left wrist","左手腕").replace("right wrist","右手腕").replace("hand","手部").replace("% frame width/s","% 画宽/秒"):/^Internal gaps ≥/.test(s)?"发声之间低于 "+(s.match(/-?[\d.]+ dBFS/)?.[0]??"阈值")+" 且至少持续 0.35 秒的间隔。剪辑、换气和噪声会影响计数。":/^Saved on this computer/.test(s)?s.replace("Saved on this computer","本机保存位置").replace("Delete this folder when the review is finished.","回看结束后可自行删除此文件夹。"):/^Draft\s+“/.test(s)?s.replace(/^Draft/,"转写"):/^Reference · |^Automatic draft · /.test(s)?s.replace(/^Reference · /,"原稿 · ").replace(/^Automatic draft · /,"转写 · ").replace(/No matching word$/,"没有对应词语"):/^No qualifying visual change\. No qualifying vocal change/.test(s)?"没有明显的视觉或声音变化。":/^Tag pause \d+$/.test(s)?"标注停顿 "+s.split(" ").at(-1):/^Appro(x|ximately)/.test(s)?s:/^\d+\/\d+ samples\. /.test(s)?s.replace(/^(\d+\/\d+) samples\. (.+)$/,(t,n,i)=>n+" 次采样。"+Q(i)):/^PARTIAL VIEW/.test(s)?s.replace("PARTIAL VIEW","部分遮挡").replace("MOUTH","嘴部").replace("BROWS","眉部").replace("EYES","眼睛").replace("NOSE","鼻子"):/^Broad estimate/.test(s)?s.replace(/^Broad estimate · (.+) at ([\d.]+) s$/,(t,n,i)=>"基础模型 · "+Q(n)+" · "+i+" 秒"):/^Other \d+$/.test(s)?"其他 "+s.slice(6)+" 类":/^All \(/.test(s)?s.replace("All","全部"):/^Fingers ·/.test(s)?ye(s.replace("Fingers","指尖间距").replaceAll(" at ","，时间 ")):/^Truth \d+%/.test(s)?s.replace("Truth","真").replace("Lie","假"):/^HAND \d/.test(s)?s.replace("HAND","手势").replace("DRAFT","转写"):/^TRUTH\s|^LIE\s/.test(s)?s.replace("TRUTH","真").replace("LIE","假"):/^FRAME\s/.test(s)?s.replace("FRAME","帧"):/^Word overlap/.test(s)?s.replace("Word overlap","词语重合"):/^Fingers \d+ px apart/.test(s)?"指尖相距 "+s.match(/\d+/)[0]+" 像素":/^(\d+) frames\s+·/.test(s)?s.replace(/^(\d+) frames\s+·\s+(\d+) changes\s+·\s+(\d+) with face$/,"$1 帧  ·  $2 处变化  ·  $3 帧检测到面部"):/^(Index|2 fingers)\s+·/.test(s)?s.replace(/^(Index|2 fingers)\s+·\s+/,(t,n)=>(n==="Index"?"食指":"两指")+" · ").replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,n,i,r)=>"比"+r+(i==="before"?"早":"晚")+"约 "+n+" 秒").replace("with ","同步于 "):/^~[\d.]+ s (before|after)/.test(s)?s.replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,n,i,r)=>"比"+r+(i==="before"?"早":"晚")+"约 "+n+" 秒"):/^with “/.test(s)?s.replace("with ","同步于 "):/^(Head|Hand) (\+|and) voice peaks/.test(s)?ye(s.replace("Head","头部动作").replace("Hand","手势").replace(/ (\+|and) voice peaks/,"与声音峰值").replace(" apart","").replace(" · "," · 相距 ")):/^(\d+) internal pauses/.test(s)?ye(s.replace("internal pauses","次停顿").replace(" of ","，共 ").replace(" measured audio"," 有效音频")):/^(Saved with placement JSON)/.test(s)?s.replace("Saved with placement JSON in the run folder. Start ","文件和定位说明已保存到分析文件夹，起点 "):/^(\d+)% width\/s/.test(s)?s.replace("% width/s","% 画宽/秒"):/^(.+)  (\d+\/\d+|—)$/.test(s)?s.replace(/^(.+)  (\d+\/\d+|—)$/,(t,n,i)=>Q(n)+"  "+i):/^\d\d:\d\d\.\d{2}\s+/.test(s)?s.replace(/^(\d\d:\d\d\.\d{2}\s+)(.+)$/,(t,n,i)=>n+Be(i)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+\//i.test(s)?s.replace(/^[A-Z]+/i,t=>Q(t)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+·/i.test(s)?s.replace(/^[A-Z]+/i,t=>Q(t)):/^(\d+) face landmarks$/.test(s)?s.replace(" face landmarks"," 个面部关键点"):/landmarks$/.test(s)&&/\d/.test(s)?s.replace(" landmarks"," 个关键点"):/^[\d.]+ s hold/.test(s)?"保持 "+s.replace(" s hold"," 秒"):/^[\d.]+ s quiet gap/.test(s)?"安静 "+s.replace(" s quiet gap"," 秒"):/^Recorded level (rose|fell)/.test(s)?s.replace("Recorded level rose by","录音电平上升").replace("Recorded level fell by","录音电平下降"):/^Iris center shifted/.test(s)?s.replace(/Iris center shifted from (\d+%) to (\d+%).*$/,"虹膜中心从 $1 移至 $2，按画面左侧起算。头部动作也会影响结果。"):/^Nose offset changed/.test(s)?s.replace(/Nose offset changed from ([-\d.]+) to ([-\d.]+).*$/,"鼻尖偏移从 $1 变为 $2，单位为半个眼距。取景和姿态都会影响结果。"):/^Nose stayed near/.test(s)?"连续 "+(s.match(/\d+/)?.[0]??"")+" 次采样中，鼻尖接近两侧外眼角的中点。":/^Lip gap moved/.test(s)?s.replace(/Lip gap moved from (\d+%) to (\d+%).*$/,"双唇间距从外眼角间距的 $1 变为 $2。正常发音也会改变口型。"):/^Shoulder midpoint/.test(s)?"肩部中点移动了画宽的 "+(s.match(/\d+%/)?.[0]??"")+"。请检查镜头是否移动。":/^Middle 80% of periodic frames. Median/.test(s)?"取周期性声音中间 80% 的范围，中位音高为 "+ye(s.match(/\d+ Hz/)?.[0]??"—")+"。可能存在倍频或半频误差。":/ Hz across adjacent voiced windows/.test(s)?"相邻发声时段的音高为 "+s.split(" Hz")[0]+" 赫兹，请回听核对。":/ recognized words across the whole clip/.test(s)?"全片共识别出 "+s.match(/\d+/)?.[0]+" 个词，计时包括停顿。":/^\d+ hand(s)?$/.test(s)?s.replace(/ hands?/," 只手"):/^(\d+\.\d+|\d+) to [\d.]+ dBFS/.test(s)||s.endsWith(" dBFS")?s.replace(" to "," 至 "):/^(\d+) to replay\.$/.test(s)?s.replace(" to replay."," 处待回听。"):/^[A-Za-z ]+ \d+%$/.test(s)?s.replace(/^(.+) (\d+%)$/,(t,n,i)=>Q(n.trim())+" "+i):/^(.+?)\s+(\d+%|—)$/.test(s)?s.replace(/^(.+?)\s+(\d+%|—)$/,(t,n,i)=>Q(n)+"  "+i):ye(s.replace(" eye spans"," 倍外眼角间距").replace(" measured audio"," 有效音频").replace(" unavailable"," 无法跟踪").replace(" face tracked"," 面部有效").replace(" tagged"," 已标注").replace(" tracked samples"," 次跟踪采样").replace(" tracking samples / s"," 次跟踪采样/秒").replace(" palm widths open"," 个掌宽的张开度").replace(" face widths swept"," 个脸宽的移动幅度").replace(" face widths apart"," 个脸宽的间距").replace(" PTS"," 点").replace("Gaps ","无法跟踪 ").replace("last ","上次 ").replace("Shoulders ","肩线 ").replace("Eye line ","眼线 ").replace("V GAP  ","指尖间距  ").replace("HOLD  ","保持  ").replace(" %/s"," %/秒").replace("Say one idea","说一个观点").replace("Reset breath","自然换气").replace("peak ","峰值 ").replace(" ms apart"," 毫秒").replace(" Hz"," 赫兹"))}function Be(s){if(typeof s!="string"||!s.trim())return s;let e=s.trim(),t=Q(e),n=t!==e?t:hi(e);if(/^(Source released|Collection off · source paused)\s+·\s+/.test(e)){let[,r,a]=e.match(/^(Source released|Collection off · source paused)\s+·\s+(.+)$/);return s.replace(e,()=>Q(r)+" · "+Be(a))}let i=/^(Saved on this computer|Draft |Reference ·|Automatic draft ·|Broad estimate|Fingers ·|Truth |Word overlap|Head \+|Hand \+|Head and|Hand and|\d+ frames\s+·|\d+ internal pauses|Sample [\d.]+ s|\d\d:\d\d\.\d+)/.test(e);return t===e&&!i&&/\s+·\s+/.test(e)&&(n=e.split(/\s+·\s+/).map(r=>hi(r)).join(" · ")),n===e&&/^(.+) \d+%$/.test(e)&&(n=e.replace(/^(.+) (\d+%)$/,(r,a,o)=>Q(a.trim())+"  "+o)),s.replace(e,()=>n)}Me(`
Peak|峰值
Quiet now|当前安静
Reset breath|自然换气
Say one idea|说一个观点
Camera|摄像头
Camera view|摄像头视角
No visible landmarks|暂无可见关键点
No motion detected|未检测到动作
Face signal unavailable|面部信号不可用
Three fingers out|伸出三指
Four fingers out|伸出四指
Lips come closer|双唇靠拢
Preparing a local playback copy…|正在生成本机回放副本…
Tracking face, posture and hands…|正在跟踪面部、姿态和手势…
Replay the line in a wider shot. Which word should coincide with the hand movement? Try holding the gesture until the phrase ends.|用更宽的画面回看这句话。手势应该配合哪个词？试着保持手势直到短语结束。
Watch once muted and listen once without the picture. Do the visible change and the vocal emphasis draw attention to the same part of the line?|先静音看一遍，再只听声音。画面上的变化和声音强调的是同一部分吗？
No additional measured change nearby. Listen first and ask which idea the speaker wanted to highlight.|附近没有测到其他明显变化。请先回听，再问演讲者想突出哪个观点。
Timing game only|仅供节奏游戏
Waiting for data|等待数据
Recordings|录像库
`);Me(`
Listen for word boundaries|听清词与词的分界
Listen once without reading. Repeat in two thought groups and compare clarity.|先不看文字听一遍。再分成两个意群重说，比较清晰度。
Can you still hear the key word? Compare another take at a steady microphone distance.|还能听清关键词吗？与麦克风保持固定距离再试一次。
Compared median periodic levels in two half-second windows. Check mic movement and automatic gain.|比较两个半秒时段中周期性声音的电平中位数。请注意麦克风移动和自动增益的影响。
Span narrows|间距缩小
Span widens|间距增大
3D unavailable|三维视图不可用
`);Me(`
Language changed for this page only.|语言仅在当前页面生效。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|没有指定已保存的记录。
Enable Face, Body or Hands.|请开启面部、身体或手部图层。
Chinese font unavailable for export.|缺少用于导出的中文字体。
Export font unavailable.|缺少用于导出的字体。
`);var is=new Map(Array.from(gn,([s,e])=>[s.toUpperCase(),e]));var Ae=!1;function ui(s){Ae=s==="zh",document.documentElement.lang=Ae?"zh-CN":"en";for(let e of document.querySelectorAll("[data-i]"))e.dataset.i||(e.dataset.i=e.textContent),e.textContent=M(e.dataset.i);for(let e of document.querySelectorAll("[data-a]"))e.title=M(e.dataset.a),e.setAttribute("aria-label",e.title);document.title=Ae?"演讲观察室 · SpeakKai":"Speaker Lens · SpeakKai";for(let e of["en","cn"])document.getElementById(e).setAttribute("aria-pressed",String(Ae===(e==="cn")))}var ss=new Map(`On device|本机处理
Help|帮助
Start camera|开启摄像头
Open video|打开视频
Close source|关闭画面
Camera off|关闭摄像头
Close video|关闭视频
Microphone|麦克风
Group|多人
Far reach|远距离
Mirror|镜像
Studio|练习室
Live|实时
Video|视频
Finished|已结束
Starting|启动中
Paused|已暂停
Practice solo or together|单人、多人都能练
Fit up to four people in frame. Keep hands in view.|最多同时观察四人。请让双手入镜。
Play|播放
Replay|重播
Pause|暂停
Sound off|声音已关
Sound on|声音已开
Position|视频位置
Continuous|不限时
Take length|练习时长
Restart|重新开始
Finish take|结束练习
Record|录制
Stop recording|停止录制
Recording|录制
Face in 3D|三维面部
Reference|示例模型
Profile estimate|侧面估计
Side contour|侧脸轮廓
Three anchors|三个参考点
Previous shape|沿用本次脸形
Reference shape|标准脸形
Save 3D model|保存三维模型
Drag to turn|拖动旋转
Drag or use arrow keys to rotate|拖动或用方向键旋转
Follow|跟随
Front|正面
Profile|侧面
Three-quarter|斜侧面
Cropped|面部不全
Hand overlap|手部遮挡
Low detail|细节不足
Small face|脸部偏小
Speakers|演讲者
Speaker|演讲者
Separate tracks · shared sound|分人观察 · 共用声音
Tap a speaker · shared sound|点选演讲者 · 共用声音
Expression|表情
Practice target|表情练习目标
Free practice|自由练习
Expression history|表情变化
Gestures|手势
21 points per hand|每只手 21 个点
Hand shapes|手势形态
Voice|声音
Mic off|麦克风已关
Shared audio|共用声音
Power, pitch, pace and pauses|音量、音高、节奏与停顿
Face details & timeline|面部细节与时间记录
Save report|保存数据
Save dashboard|保存分析图
Video size|录制分辨率
Review|回看
Practice with everyone’s permission. Media stays on this device.|请先征得所有入镜者的同意。音视频仅在本机处理。
Credits|技术与许可
How it works|使用说明
Close|关闭
Check tracking engine|检测分析功能
Review recording|回看录制
Cancel|取消
Cancel export|取消导出
Retry export|重新导出
Save original|保存原片
Export|导出
Export canceled. Retry or save your source.|导出已取消。可重新导出或保存原片。
Export failed. Retry at 1080p or keep the original.|导出未成功。请改用 1080p 重试，或保留原片。
Encoding unavailable. Keep the original.|当前浏览器不支持该编码。请保留原片。
Export complete|导出完成
Keep source|保留原片
Recording has stopped. Download the movie before closing.|录制已停止。请在离开前下载视频。
Download|下载
Turn|转头
Nod|仰俯
Tilt|侧倾
Rotation|模型角度
Reference model · no camera|示例模型 · 未使用摄像头
Reference model · rotate to inspect|示例模型 · 可旋转查看
Face landmarks|面部关键点
478 face landmarks|478 个面部关键点
Dim points estimated|暗点为估计值
With front reference|已参考正面
Hold facing forward first|先正对镜头稍作停留
No face in view|未检测到面部
Looking for faces|正在寻找面部
Waiting for camera|等待摄像头
No live reading|暂无读数
No hand in view|未检测到手
Hand in view|手部入镜
Hands in view|双手入镜
Hands unclear|手部不清楚
Other hands unassigned|部分手部归属不明
Limit reached|人数已达上限
Spacing|间距
Spread|手指张幅
Sweep|移动幅度
Tip gap|指尖间距
face widths|个脸宽
palm widths|个掌宽
Near eye closed|近侧眼闭合
Firm expression|眉眼收紧
Open smile|张嘴笑
Smile & squint|笑时眯眼
Movement strength|动作强度
Smiling|嘴角上扬
Brows|眉毛
Opening|张口
Measured|已测
Tracked|可测时长
Missing|不可测
Other|其他
No readings|暂无数据
Time share|时间占比
View limited|角度受限
Turn toward camera|请朝向镜头
Power|音量
Pitch|音高
Pace|节奏
Pauses|停顿
peaks/s|峰/秒
internal pauses|次句间停顿
Speaking gaps|语流内停顿
File audio|视频音轨
Level|电平
Shared across speakers|多人共用声音
Choose microphone before starting|开启前可勾选麦克风
Tracked time|可测时长
Rest|静止
Lip gap|唇间距
Near eye|近侧眼睑
Nose width|鼻翼宽度
Left cheek|左脸颊
Right cheek|右脸颊
Ear tilt|双耳倾角
Brief changes|短时变化
Pause log|停顿记录
No match|未匹配
Mixed|混合
Angles in degrees|角度估计
No sound|无声音
No hands|未检测到手
Movement|动作
Loading face model…|正在加载面部模型…
Loading hand model…|正在加载手部模型…
Loading pose model…|正在加载姿态模型…
Loading on-device tracking…|正在加载本机分析功能…
Ready|已就绪
Camera and microphone are off.|摄像头和麦克风已关闭。
Camera access was blocked. Allow it for this site or open a video.|摄像头权限被拒绝。可在浏览器中允许本站使用或选择本机视频。
Microphone unavailable. Allow it or turn off Microphone, then start again.|麦克风不可用。请允许使用，或取消勾选麦克风后重试。
No camera signal. Check the device or open a video.|没有摄像头信号。检查设备或打开本机视频。
Camera disconnected. The last take is available below.|摄像头已断开。仍可在下方保存本次数据。
Microphone disconnected. Recording stopped.|麦克风已断开。录制已停止。
Tracking could not start. Check the connection or try a current browser.|分析功能未能启动。请检查网络或更新浏览器后重试。
Tracking paused. Restart the source to try again.|分析中断。请重新开启画面后重试。
Choose a playable video file.|请选择浏览器能播放的视频文件。
Seek starts a new analysis at this position.|从当前播放位置重新分析。
Live sound analysis is unavailable in this browser.|当前浏览器不支持实时声音分析。
Recording needs a compatible browser.|请使用支持录制的浏览器。
Start a new take?|开始新一轮练习？
This clears the current measurements. Save the report first to keep them.|当前数据会重置。如需保留，请先保存数据。
Start over|重新开始
Record without sound?|录制无声视频？
Your microphone is off. Cancel to turn it on before starting the camera.|麦克风已关闭。如需录音，请取消并在开启摄像头前勾选麦克风。
Record silently|录制无声视频
Replace unsaved recording?|替换未保存的录制？
Download the previous video before recording again if you want to keep it.|如需保留上一段视频，请先下载。
Replace|替换
Recording failed. Try 1080p in a current browser.|录制未成功。请在新版浏览器中尝试 1080p。
Recording saved in this tab. Download before leaving.|录制已完成。请在离开前下载。
Finishing recording…|正在完成录制…
Recording stopped at the browser size limit.|已达到浏览器录制大小上限，录制停止。
Graph|图表
Save|保存
Report|数据
Recording in progress|正在录制
Start the camera or open a video first.|请先开启摄像头或打开视频。
Check with group mode off only for solo practice.|单人练习时才可关闭多人模式。
Match|达到
Track|轨迹
Tracking|分析中
One voice track|单一音轨
Camera|摄像头
Decoder unavailable|无法解码
Voice analysis off|声音分析已关
Focus|当前观察
Source|画面
View|视角
Tracking lost|跟踪中断
Waiting|等待中
Current|当前
Recorded without sound|无声录制
Audio included|含音频
No speaker selected|未选演讲者
Angles estimated|角度估计
Observed|可见
Estimated|估计
File playback|本机回放
elapsed|已过
remaining|剩余
Enable the microphone before starting.|开启摄像头前勾选麦克风。
Turn sideways slowly after facing front.|先正对镜头，再慢慢转向侧面。
No microphone signal|无麦克风信号
Tracking engine ready|分析功能已就绪
3D view|三维视角
Keep hands separated|请让手势分开
Shape|形状
Hold|持续
Seconds|秒
Choose video|选择视频
Stop|停止
Front view needed|需要正面视角
Calibration|校准
Step closer for details|靠近镜头可观察细节
Seek to start a new take|拖动进度条会开始新一轮
Video analysis|视频分析
Options|选项
No track|未跟踪
Tap to play|点击播放
New length applies on restart.|下次重新开始时使用新时长。
Room|全场
Settings|设置
Open|打开
Sending nothing|仅本机
Draft|草稿`.split(`
`).map(s=>s.split("|"))),M=s=>s?Ae?ss.get(s)??Be(String(s)):String(s):"",di=()=>Ae?[["先准备好画面","分析在浏览器内运行。第一次需从本站加载模型。只有点击开启后才请求摄像头权限。麦克风默认关闭，录制需要另行点击。所有入镜者都应同意拍摄。"],["远距离和多人","远距离模式会扫描画面中的小区域，再追踪面部。用清晰的高清画面，尽量正面打光。最多四人。每张卡片的小圆点标出此人在画面中的位置。编号只按位置和移动推算，遮挡、交叉和切镜后可能变化。无法确定归属的手势会留空。声音为全场共用。"],["观察转头","开始时正对镜头停一秒，再慢慢转头。三维视图可拖动。跟随视角显示镜头估计的姿态，其他视角仅改变观察方向。转头、仰俯、侧倾都以原始镜头为准。镜像不改变数据。暗点为可能被遮挡或参考正面估计的部分。侧面只显示大致角度范围。蓝、黄、红点分别表示近侧眼、鼻尖和嘴角。亮线为检测到的轮廓，灰色网格仅作参考。完全侧面可能丢失跟踪。"],["如何看数据","面部模型共 478 个点。唇间距、鼻翼宽度和脸颊位置用眼外角间距的百分比表示。近侧眼睑开合以该眼宽度为基准，双耳线来自姿态关键点。角度为度数。单镜头无法精确测量深度或还原看不见的部分。"],["表情和动作","表情为可见的动作组合。练习目标是舞台表演选择，不能判断内心感受。折线为近六秒动作强度，圆环仅计算有效观察时长。斜侧面只保留可靠的近侧眼和嘴部变化。手势要连续出现三帧。手指张幅以掌宽计，扫动和间距以脸宽计。"],["声音和停顿","音量单位是 dBFS，音高是 Hz，节奏为每秒声音重音峰数。仅统计语流中约 0.3 秒以上的安静间隔。可在时间记录中为停顿加标签。"],["保存与退出","摄像头可在练习后关闭。录制会从新一轮开始，将画面与图表合成视频，格式取决于浏览器。支持 WebCodecs 时，在练习结束后生成 MP4，完成前请保持此页面打开。4K 指合成画面尺寸。源画质由摄像头和设备决定。下载后再离开。报告不含视频或原始音频，OBJ 是单帧相对尺寸的面部表面，请妥善保管。"]]:[["Set up the shot","Analysis runs in this browser. The first session loads models from this site. Camera access starts only on request. Microphone and recording are separate choices. Get permission from everyone in the shot."],["Distance and groups","Far reach scans smaller regions of the original frame. Use good front light and a sharp HD picture. Up to four speakers are tracked by position and motion. The dot on each card locates that face in the shot. Numbers may change across cuts, overlaps or crossings. Uncertain hands stay unassigned. Audio describes the room."],["See a turn","Face forward for one second, then turn slowly. Drag the mesh to inspect it. Follow shows the estimated pose. The other views move your viewpoint only. Turn, nod and tilt use unmirrored camera angles. Dim points may be hidden or based on a recent front view. On a profile, the view switches to an angle range. In Follow, blue, yellow and red mark the near eye, nose and mouth. A bright line follows the detected silhouette. The grey mesh is a reference. Full profiles can lose tracking."],["Read the geometry","The face model has 478 landmarks. Lip gap, nose width and cheek positions are percentages of outer eye span. Near eye opening uses its own eye width. Ear tilt uses pose landmarks. A single lens estimates relative depth and cannot measure the hidden side."],["Expressions and gestures","Expression labels describe visible movements. Practice targets are acting choices, not readings of feelings. Lines show movement strength over six seconds. The ring uses tracked time only. Oblique views keep supported eye and lip actions. Hands need three successive observations. Spread uses palm widths. Sweep and spacing use face widths."],["Sound and silence","Power is recorded level in dBFS. Pitch is in Hz. Pace counts vocal peaks per second. Only quiet gaps of about 0.3 seconds or more between voiced sounds count as pauses. Tag them yourself in the timeline."],["Save and leave","Record starts a new take with the dashboard and speaker in one video. On browsers with WebCodecs, the MP4 is drawn after the take. Leave this tab open until it finishes. Formats vary by browser. 4K sets the canvas size. Picture detail depends on the camera. Download before leaving. Reports omit raw audio and video. OBJ saves one estimated face surface in relative units. Keep these files private."]];var Y=(s,e,t)=>Math.max(e,Math.min(t,s));/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Un=0,Fn=1,On=2,kn=3,Bn=4,zn=5,Vn=6,Hn=7;var Gn=300;var wn=1e3,ft=1001,Tn=1002;var wi=1006;var Ti=1008;var Ei=1009;var Ai=1023;var mt=2300,Bt=2301,Ot=2302,En=2400,An=2401,Cn=2402;var Wn="",de="srgb",Rn="srgb-linear",In="linear",kt="srgb";var pt=2e3,Pn=2001;var gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,rs=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ee[s&255]+ee[s>>8&255]+ee[s>>16&255]+ee[s>>24&255]+"-"+ee[e&255]+ee[e>>8&255]+"-"+ee[e>>16&15|64]+ee[e>>24&255]+"-"+ee[t&63|128]+ee[t>>8&255]+"-"+ee[t>>16&255]+ee[t>>24&255]+ee[n&255]+ee[n>>8&255]+ee[n>>16&255]+ee[n>>24&255]).toLowerCase()}function G(s,e,t){return Math.max(e,Math.min(t,s))}function as(s,e){return(s%e+e)%e}function _n(s,e,t){return(1-t)*s+t*e}var xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||c!==d||l!==f||h!==p){let x=1-o,g=c*d+l*f+h*p+u*m,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,g*v);x=Math.sin(x*S)/w,o=Math.sin(o*S)/w}let T=o*v;if(c=c*x+d*T,l=l*x+f*T,h=h*x+p*T,u=u*x+m*T,x===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new U,fi=new ae,F=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],x=i[3],g=i[6],v=i[1],y=i[4],T=i[7],w=i[2],S=i[5],b=i[8];return r[0]=a*m+o*v+c*w,r[3]=a*x+o*y+c*S,r[6]=a*g+o*T+c*b,r[1]=l*m+h*v+u*w,r[4]=l*x+h*y+u*S,r[7]=l*g+h*T+u*b,r[2]=d*m+f*v+p*w,r[5]=d*x+f*y+p*S,r[8]=d*g+f*T+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(i*l-h*n)*m,e[2]=(o*n-i*a)*m,e[3]=d*m,e[4]=(h*t-i*c)*m,e[5]=(i*r-o*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vn.makeScale(e,t)),this}rotate(e){return this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new F;function Ln(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var pi={};function Dn(s){s in pi||(pi[s]=!0,console.warn(s))}var mi=new F().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gi=new F().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function os(){let s={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(i.r=Se(i.r),i.g=Se(i.g),i.b=Se(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(i.r=Qe(i.r),i.g=Qe(i.g),i.b=Qe(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?In:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Dn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Dn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Rn]:{primaries:e,whitePoint:n,transfer:In,toXYZ:mi,fromXYZ:gi,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:mi,fromXYZ:gi,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),s}var ue=os();function Se(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qe(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $e,zt=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$e===void 0&&($e=Ln("canvas")),$e.width=e.width,$e.height=e.height;let i=$e.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$e}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ln("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Se(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Se(t[n]/255)*255):t[n]=Se(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ls=0,Vt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yn(i[a].image)):r.push(yn(i[a]))}else r=yn(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yn(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zt.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cs=0,Mn=new U,et=class s extends gt{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ft,i=ft,r=wi,a=Ti,o=Ai,c=Ei,l=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=Xn(),this.name="",this.source=new Vt(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mn).x}get height(){return this.source.getSize(Mn).y}get depth(){return this.source.getSize(Mn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gn)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case ft:e.x=e.x<0?0:1;break;case Tn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case ft:e.y=e.y<0?0:1;break;case Tn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};et.DEFAULT_IMAGE=null;et.DEFAULT_MAPPING=Gn;et.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,p,m,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,m,x)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Je.setFromMatrixColumn(e,0).length(),r=1/Je.setFromMatrixColumn(e,1).length(),a=1/Je.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-m*l,t[9]=-o*c,t[2]=m-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,m=l*u;t[0]=d+m*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=m+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,m=l*u;t[0]=d-m*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=m-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+m,t[1]=c*u,t[5]=m*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=m-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-m*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+m,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hs,e,us)}lookAt(e,t,n){let i=this.elements;return le.subVectors(e,t),le.lengthSq()===0&&(le.z=1),le.normalize(),Ce.crossVectors(n,le),Ce.lengthSq()===0&&(Math.abs(n.z)===1?le.x+=1e-4:le.z+=1e-4,le.normalize(),Ce.crossVectors(n,le)),Ce.normalize(),Dt.crossVectors(le,Ce),i[0]=Ce.x,i[4]=Dt.x,i[8]=le.x,i[1]=Ce.y,i[5]=Dt.y,i[9]=le.y,i[2]=Ce.z,i[6]=Dt.z,i[10]=le.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],x=n[10],g=n[14],v=n[3],y=n[7],T=n[11],w=n[15],S=i[0],b=i[4],N=i[8],P=i[12],z=i[1],I=i[5],R=i[9],A=i[13],L=i[2],C=i[6],O=i[10],V=i[14],re=i[3],oe=i[7],ve=i[11],me=i[15];return r[0]=a*S+o*z+c*L+l*re,r[4]=a*b+o*I+c*C+l*oe,r[8]=a*N+o*R+c*O+l*ve,r[12]=a*P+o*A+c*V+l*me,r[1]=h*S+u*z+d*L+f*re,r[5]=h*b+u*I+d*C+f*oe,r[9]=h*N+u*R+d*O+f*ve,r[13]=h*P+u*A+d*V+f*me,r[2]=p*S+m*z+x*L+g*re,r[6]=p*b+m*I+x*C+g*oe,r[10]=p*N+m*R+x*O+g*ve,r[14]=p*P+m*A+x*V+g*me,r[3]=v*S+y*z+T*L+w*re,r[7]=v*b+y*I+T*C+w*oe,r[11]=v*N+y*R+T*O+w*ve,r[15]=v*P+y*A+T*V+w*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],x=e[11],g=e[15];return p*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+m*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+x*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+g*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],x=e[14],g=e[15],v=u*x*l-m*d*l+m*c*f-o*x*f-u*c*g+o*d*g,y=p*d*l-h*x*l-p*c*f+a*x*f+h*c*g-a*d*g,T=h*m*l-p*u*l+p*o*f-a*m*f-h*o*g+a*u*g,w=p*u*c-h*m*c-p*o*d+a*m*d+h*o*x-a*u*x,S=t*v+n*y+i*T+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=v*b,e[1]=(m*d*r-u*x*r-m*i*f+n*x*f+u*i*g-n*d*g)*b,e[2]=(o*x*r-m*c*r+m*i*l-n*x*l-o*i*g+n*c*g)*b,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*b,e[4]=y*b,e[5]=(h*x*r-p*d*r+p*i*f-t*x*f-h*i*g+t*d*g)*b,e[6]=(p*c*r-a*x*r-p*i*l+t*x*l+a*i*g-t*c*g)*b,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*b,e[8]=T*b,e[9]=(p*u*r-h*m*r-p*n*f+t*m*f+h*n*g-t*u*g)*b,e[10]=(a*m*r-p*o*r+p*n*l-t*m*l-a*n*g+t*o*g)*b,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*b,e[12]=w*b,e[13]=(h*m*i-p*u*i+p*n*d-t*m*d-h*n*x+t*u*x)*b,e[14]=(p*o*i-a*m*i-p*n*c+t*m*c+a*n*x-t*o*x)*b,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,m=a*h,x=a*u,g=o*u,v=c*l,y=c*h,T=c*u,w=n.x,S=n.y,b=n.z;return i[0]=(1-(m+g))*w,i[1]=(f+T)*w,i[2]=(p-y)*w,i[3]=0,i[4]=(f-T)*S,i[5]=(1-(d+g))*S,i[6]=(x+v)*S,i[7]=0,i[8]=(p+y)*b,i[9]=(x-v)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Je.set(i[0],i[1],i[2]).length(),a=Je.set(i[4],i[5],i[6]).length(),o=Je.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],_e.copy(this);let l=1/r,h=1/a,u=1/o;return _e.elements[0]*=l,_e.elements[1]*=l,_e.elements[2]*=l,_e.elements[4]*=h,_e.elements[5]*=h,_e.elements[6]*=h,_e.elements[8]*=u,_e.elements[9]*=u,_e.elements[10]*=u,t.setFromRotationMatrix(_e),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=pt,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(c)p=r/(a-r),m=a*r/(a-r);else if(o===pt)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pn)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pt,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(c)p=1/(a-r),m=a/(a-r);else if(o===pt)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===Pn)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Je=new U,_e=new fe,hs=new U(0,0,0),us=new U(1,1,1),Ce=new U,Dt=new U,le=new U,_i=new fe,xi=new ae,we=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-G(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(G(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _i.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_i,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xi.setFromEuler(this),this.setFromQuaternion(xi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};we.DEFAULT_ORDER="XYZ";var Ht=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ds=0,vi=new U,Ke=new ae,be=new fe,Nt=new U,dt=new U,fs=new U,ps=new ae,yi=new U(1,0,0),Mi=new U(0,1,0),bi=new U(0,0,1),Si={type:"added"},ms={type:"removed"},je={type:"childadded",child:null},bn={type:"childremoved",child:null},tt=class s extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ds++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new we,n=new ae,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new F}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ht,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ke.setFromAxisAngle(e,t),this.quaternion.multiply(Ke),this}rotateOnWorldAxis(e,t){return Ke.setFromAxisAngle(e,t),this.quaternion.premultiply(Ke),this}rotateX(e){return this.rotateOnAxis(yi,e)}rotateY(e){return this.rotateOnAxis(Mi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return vi.copy(e).applyQuaternion(this.quaternion),this.position.add(vi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yi,e)}translateY(e){return this.translateOnAxis(Mi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(be.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nt.copy(e):Nt.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?be.lookAt(dt,Nt,this.up):be.lookAt(Nt,dt,this.up),this.quaternion.setFromRotationMatrix(be),i&&(be.extractRotation(i.matrixWorld),Ke.setFromRotationMatrix(be),this.quaternion.premultiply(Ke.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Si),je.child=e,this.dispatchEvent(je),je.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ms),bn.child=e,this.dispatchEvent(bn),bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),be.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),be.multiply(e.parent.matrixWorld)),e.applyMatrix4(be),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Si),je.child=e,this.dispatchEvent(je),je.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,e,fs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,ps,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};tt.DEFAULT_UP=new U(0,1,0);tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Re={h:0,s:0,l:0},Ut={h:0,s:0,l:0};function Sn(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var $=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=de){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ue.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ue.workingColorSpace){return this.r=e,this.g=t,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ue.workingColorSpace){if(e=as(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sn(a,r,e+1/3),this.g=Sn(a,r,e),this.b=Sn(a,r,e-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(e,t=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=de){let n=Ci[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Se(e.r),this.g=Se(e.g),this.b=Se(e.b),this}copyLinearToSRGB(e){return this.r=Qe(e.r),this.g=Qe(e.g),this.b=Qe(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=de){return ue.workingToColorSpace(te.copy(this),e),Math.round(G(te.r*255,0,255))*65536+Math.round(G(te.g*255,0,255))*256+Math.round(G(te.b*255,0,255))}getHexString(e=de){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ue.workingColorSpace){ue.workingToColorSpace(te.copy(this),t);let n=te.r,i=te.g,r=te.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ue.workingColorSpace){return ue.workingToColorSpace(te.copy(this),t),e.r=te.r,e.g=te.g,e.b=te.b,e}getStyle(e=de){ue.workingToColorSpace(te.copy(this),e);let t=te.r,n=te.g,i=te.b;return e!==de?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Re),this.setHSL(Re.h+e,Re.s+t,Re.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Re),e.getHSL(Ut);let n=_n(Re.h,Ut.h,t),i=_n(Re.s,Ut.s,t),r=_n(Re.l,Ut.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},te=new $;$.NAMES=Ci;function Ri(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function se(s){let e={};for(let t=0;t<s.length;t++){let n=Ri(s[t]);for(let i in n)e[i]=n[i]}return e}function Ft(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function gs(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ze=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gt=class extends ze{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:En,endingEnd:En}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case An:r=e,o=2*t-n;break;case Cn:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case An:a=e,c=2*n-t;break;case Cn:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,x=m*p,g=-d*x+2*d*m-d*p,v=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,y=(-1-f)*x+(1.5+f)*m+.5*p,T=f*x-f*m;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[l+w]+y*a[c+w]+T*a[u+w];return r}},Wt=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Xt=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ce=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ft(t,this.TimeBufferType),this.values=Ft(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ft(e.times,Array),values:Ft(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xt(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wt(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gt(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mt:t=this.InterpolantFactoryMethodDiscrete;break;case Bt:t=this.InterpolantFactoryMethodLinear;break;case Ot:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mt;case this.InterpolantFactoryMethodLinear:return Bt;case this.InterpolantFactoryMethodSmooth:return Ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&gs(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ot,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[d+p]||m!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ce.prototype.ValueTypeName="";ce.prototype.TimeBufferType=Float32Array;ce.prototype.ValueBufferType=Float32Array;ce.prototype.DefaultInterpolation=Bt;var Ie=class extends ce{constructor(e,t,n){super(e,t,n)}};Ie.prototype.ValueTypeName="bool";Ie.prototype.ValueBufferType=Array;Ie.prototype.DefaultInterpolation=mt;Ie.prototype.InterpolantFactoryMethodLinear=void 0;Ie.prototype.InterpolantFactoryMethodSmooth=void 0;var qt=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};qt.prototype.ValueTypeName="color";var Yt=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};Yt.prototype.ValueTypeName="number";var Zt=class extends ze{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)ae.slerpFlat(r,0,a,l-o,a,l,c);return r}},_t=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Zt(this.times,this.values,this.getValueSize(),e)}};_t.prototype.ValueTypeName="quaternion";_t.prototype.InterpolantFactoryMethodSmooth=void 0;var Pe=class extends ce{constructor(e,t,n){super(e,t,n)}};Pe.prototype.ValueTypeName="string";Pe.prototype.ValueBufferType=Array;Pe.prototype.DefaultInterpolation=mt;Pe.prototype.InterpolantFactoryMethodLinear=void 0;Pe.prototype.InterpolantFactoryMethodSmooth=void 0;var $t=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};$t.prototype.ValueTypeName="vector";var Jt=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ii=new Jt,Kt=class{constructor(e){this.manager=e!==void 0?e:Ii,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kt.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn="\\[\\]\\.:\\/",_s=new RegExp("["+qn+"]","g"),Yn="[^"+qn+"]",xs="[^"+qn.replace("\\.","")+"]",vs=/((?:WC+[\/:])*)/.source.replace("WC",Yn),ys=/(WCOD+)?/.source.replace("WCOD",xs),Ms=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yn),bs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yn),Ss=new RegExp("^"+vs+ys+Ms+bs+"$"),ws=["material","materials","bones","map"],Nn=class{constructor(e,t,n){let i=n||X.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},X=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_s,"")}static parseTrackName(e){let t=Ss.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ws.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};X.Composite=Nn;X.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X.prototype.GetterByBindingType=[X.prototype._getValue_direct,X.prototype._getValue_array,X.prototype._getValue_arrayElement,X.prototype._getValue_toArray];X.prototype.SetterByBindingTypeAndVersioning=[[X.prototype._setValue_direct,X.prototype._setValue_direct_setNeedsUpdate,X.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X.prototype._setValue_array,X.prototype._setValue_array_setNeedsUpdate,X.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X.prototype._setValue_arrayElement,X.prototype._setValue_arrayElement_setNeedsUpdate,X.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X.prototype._setValue_fromArray,X.prototype._setValue_fromArray_setNeedsUpdate,X.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xo=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ts=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Es=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,As=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Is=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ps=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ls=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ds=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ns=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Us=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Os=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ks=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zs=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ws=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ys=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zs=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$s=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Js=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ks=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,js=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,er=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tr="gl_FragColor = linearToOutputTexel( gl_FragColor );",nr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ir=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rr=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ar=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,or=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ur=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dr=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mr=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gr=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_r=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vr=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mr=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,br=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sr=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wr=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tr=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Er=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ar=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ir=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nr=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ur=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Or=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Br=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zr=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gr=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yr=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$r=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qr=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ea=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ta=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,na=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ia=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ra=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aa=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,oa=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,la=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ca=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ha=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ua=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,da=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fa=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pa=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ma=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ga=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_a=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xa=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,va=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ya=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ma=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ba=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sa=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ta=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ea=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Aa=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ca=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ra=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ia=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pa=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,La=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Da=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Na=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ua=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fa=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Oa=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ka=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ba=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,za=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Va=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ha=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ga=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wa=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xa=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qa=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ya=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Za=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$a=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ja=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ka=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ja=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qa=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eo=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,to=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,no=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,io=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,k={alphahash_fragment:Ts,alphahash_pars_fragment:Es,alphamap_fragment:As,alphamap_pars_fragment:Cs,alphatest_fragment:Rs,alphatest_pars_fragment:Is,aomap_fragment:Ps,aomap_pars_fragment:Ls,batching_pars_vertex:Ds,batching_vertex:Ns,begin_vertex:Us,beginnormal_vertex:Fs,bsdfs:Os,iridescence_fragment:ks,bumpmap_pars_fragment:Bs,clipping_planes_fragment:zs,clipping_planes_pars_fragment:Vs,clipping_planes_pars_vertex:Hs,clipping_planes_vertex:Gs,color_fragment:Ws,color_pars_fragment:Xs,color_pars_vertex:qs,color_vertex:Ys,common:Zs,cube_uv_reflection_fragment:$s,defaultnormal_vertex:Js,displacementmap_pars_vertex:Ks,displacementmap_vertex:js,emissivemap_fragment:Qs,emissivemap_pars_fragment:er,colorspace_fragment:tr,colorspace_pars_fragment:nr,envmap_fragment:ir,envmap_common_pars_fragment:sr,envmap_pars_fragment:rr,envmap_pars_vertex:ar,envmap_physical_pars_fragment:_r,envmap_vertex:or,fog_vertex:lr,fog_pars_vertex:cr,fog_fragment:hr,fog_pars_fragment:ur,gradientmap_pars_fragment:dr,lightmap_pars_fragment:fr,lights_lambert_fragment:pr,lights_lambert_pars_fragment:mr,lights_pars_begin:gr,lights_toon_fragment:xr,lights_toon_pars_fragment:vr,lights_phong_fragment:yr,lights_phong_pars_fragment:Mr,lights_physical_fragment:br,lights_physical_pars_fragment:Sr,lights_fragment_begin:wr,lights_fragment_maps:Tr,lights_fragment_end:Er,logdepthbuf_fragment:Ar,logdepthbuf_pars_fragment:Cr,logdepthbuf_pars_vertex:Rr,logdepthbuf_vertex:Ir,map_fragment:Pr,map_pars_fragment:Lr,map_particle_fragment:Dr,map_particle_pars_fragment:Nr,metalnessmap_fragment:Ur,metalnessmap_pars_fragment:Fr,morphinstance_vertex:Or,morphcolor_vertex:kr,morphnormal_vertex:Br,morphtarget_pars_vertex:zr,morphtarget_vertex:Vr,normal_fragment_begin:Hr,normal_fragment_maps:Gr,normal_pars_fragment:Wr,normal_pars_vertex:Xr,normal_vertex:qr,normalmap_pars_fragment:Yr,clearcoat_normal_fragment_begin:Zr,clearcoat_normal_fragment_maps:$r,clearcoat_pars_fragment:Jr,iridescence_pars_fragment:Kr,opaque_fragment:jr,packing:Qr,premultiplied_alpha_fragment:ea,project_vertex:ta,dithering_fragment:na,dithering_pars_fragment:ia,roughnessmap_fragment:sa,roughnessmap_pars_fragment:ra,shadowmap_pars_fragment:aa,shadowmap_pars_vertex:oa,shadowmap_vertex:la,shadowmask_pars_fragment:ca,skinbase_vertex:ha,skinning_pars_vertex:ua,skinning_vertex:da,skinnormal_vertex:fa,specularmap_fragment:pa,specularmap_pars_fragment:ma,tonemapping_fragment:ga,tonemapping_pars_fragment:_a,transmission_fragment:xa,transmission_pars_fragment:va,uv_pars_fragment:ya,uv_pars_vertex:Ma,uv_vertex:ba,worldpos_vertex:Sa,background_vert:wa,background_frag:Ta,backgroundCube_vert:Ea,backgroundCube_frag:Aa,cube_vert:Ca,cube_frag:Ra,depth_vert:Ia,depth_frag:Pa,distanceRGBA_vert:La,distanceRGBA_frag:Da,equirect_vert:Na,equirect_frag:Ua,linedashed_vert:Fa,linedashed_frag:Oa,meshbasic_vert:ka,meshbasic_frag:Ba,meshlambert_vert:za,meshlambert_frag:Va,meshmatcap_vert:Ha,meshmatcap_frag:Ga,meshnormal_vert:Wa,meshnormal_frag:Xa,meshphong_vert:qa,meshphong_frag:Ya,meshphysical_vert:Za,meshphysical_frag:$a,meshtoon_vert:Ja,meshtoon_frag:Ka,points_vert:ja,points_frag:Qa,shadow_vert:eo,shadow_frag:to,sprite_vert:no,sprite_frag:io},E={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},Pi={basic:{uniforms:se([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.fog]),vertexShader:k.meshbasic_vert,fragmentShader:k.meshbasic_frag},lambert:{uniforms:se([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.fog,E.lights,{emissive:{value:new $(0)}}]),vertexShader:k.meshlambert_vert,fragmentShader:k.meshlambert_frag},phong:{uniforms:se([E.common,E.specularmap,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.fog,E.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30}}]),vertexShader:k.meshphong_vert,fragmentShader:k.meshphong_frag},standard:{uniforms:se([E.common,E.envmap,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.roughnessmap,E.metalnessmap,E.fog,E.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:k.meshphysical_vert,fragmentShader:k.meshphysical_frag},toon:{uniforms:se([E.common,E.aomap,E.lightmap,E.emissivemap,E.bumpmap,E.normalmap,E.displacementmap,E.gradientmap,E.fog,E.lights,{emissive:{value:new $(0)}}]),vertexShader:k.meshtoon_vert,fragmentShader:k.meshtoon_frag},matcap:{uniforms:se([E.common,E.bumpmap,E.normalmap,E.displacementmap,E.fog,{matcap:{value:null}}]),vertexShader:k.meshmatcap_vert,fragmentShader:k.meshmatcap_frag},points:{uniforms:se([E.points,E.fog]),vertexShader:k.points_vert,fragmentShader:k.points_frag},dashed:{uniforms:se([E.common,E.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:k.linedashed_vert,fragmentShader:k.linedashed_frag},depth:{uniforms:se([E.common,E.displacementmap]),vertexShader:k.depth_vert,fragmentShader:k.depth_frag},normal:{uniforms:se([E.common,E.bumpmap,E.normalmap,E.displacementmap,{opacity:{value:1}}]),vertexShader:k.meshnormal_vert,fragmentShader:k.meshnormal_frag},sprite:{uniforms:se([E.sprite,E.fog]),vertexShader:k.sprite_vert,fragmentShader:k.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:k.background_vert,fragmentShader:k.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:k.backgroundCube_vert,fragmentShader:k.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:k.cube_vert,fragmentShader:k.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:k.equirect_vert,fragmentShader:k.equirect_frag},distanceRGBA:{uniforms:se([E.common,E.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:k.distanceRGBA_vert,fragmentShader:k.distanceRGBA_frag},shadow:{uniforms:se([E.lights,E.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:k.shadow_vert,fragmentShader:k.shadow_frag}};Pi.physical={uniforms:se([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:k.meshphysical_vert,fragmentShader:k.meshphysical_frag};var Ve=(1+Math.sqrt(5))/2,nt=1/Ve,Lp=[new U(-Ve,nt,0),new U(Ve,nt,0),new U(-nt,0,Ve),new U(nt,0,Ve),new U(0,Ve,-nt),new U(0,Ve,nt),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);var Fp={[Un]:Fn,[On]:Vn,[Bn]:Hn,[kn]:zn,[Fn]:Un,[Vn]:On,[Hn]:Bn,[zn]:kn};var He={points:[[0,-3.4064,5.97951],[0,-1.12687,7.4756],[0,-2.08902,6.05827],[-.46393,.95536,6.63358],[0,-.46317,7.58658],[0,.36567,7.24287],[0,2.47325,5.78863],[-4.25308,2.57765,3.2797],[0,4.01904,5.28476],[0,4.88598,5.38526],[0,8.26178,4.48153],[0,-3.70681,5.86492],[0,-3.9183,5.56943],[0,-3.99444,5.21948],[0,-4.5424,5.40475],[0,-4.74558,5.52946],[0,-5.01957,5.60145],[0,-5.36512,5.53544],[0,-6.14962,5.07137],[0,-1.5011,7.1122],[-.41611,-1.46645,6.44766],[-7.08796,5.4348,.09962],[-2.62864,2.0359,3.84812],[-3.19836,1.98582,3.79695],[-3.77515,2.0394,3.64619],[-4.46582,2.42295,3.15517],[-2.16429,2.18987,3.85182],[-3.20823,3.22393,4.11582],[-2.6738,3.20534,4.0922],[-3.74519,3.16529,3.97241],[-4.16102,3.05907,3.71955],[-5.06201,1.93442,2.77609],[-2.26666,-7.42577,4.38981],[-4.44586,2.66399,3.17342],[-7.21453,2.26301,.07315],[-5.79979,2.34955,2.20406],[-2.84494,-.72087,4.43313],[-.71145,-3.32936,5.87704],[-.60603,-3.92456,5.44492],[-1.43161,-3.50095,5.49619],[-1.91491,-3.80315,5.02893],[-1.13104,-3.97394,5.18965],[-1.56355,-4.08276,4.84226],[-2.65011,-5.00365,4.18848],[-.42705,-1.09413,7.36053],[-.4964,-.47566,7.44036],[-5.25331,3.88158,3.36316],[-1.7187,.97461,4.55836],[-1.60863,-.94252,5.81419],[-1.65127,-.61087,5.58132],[-4.7655,-.70155,3.53463],[-.47831,.29577,7.10101],[-3.73496,4.50823,4.55045],[-4.5886,4.30204,4.04848],[-6.27933,6.61543,1.42585],[-1.22094,4.14217,5.10604],[-2.19349,3.10032,4.00058],[-3.10264,-4.35298,4.0959],[-6.71968,-4.78864,-1.7454],[-1.19382,-1.3068,5.73775],[-.72977,-1.59371,5.83321],[-2.45621,-4.34262,4.28388],[-2.20482,-4.30451,4.1625],[-4.98589,4.80246,3.75198],[-1.59229,-1.25771,5.45695],[-2.64455,4.52465,4.92156],[-2.76029,5.10097,5.01599],[-3.52396,8.00598,3.72916],[-5.59976,5.71547,2.72426],[-3.06393,6.56614,4.52998],[-5.72097,4.25458,2.83085],[-6.37439,4.78559,1.59169],[-.67273,-3.68802,5.7378],[-1.26256,-3.78769,5.41778],[-1.73255,-3.95277,5.00058],[-1.04362,-1.46497,5.66246],[-2.32123,-4.32907,4.25816],[-2.05685,-4.47767,4.52088],[-2.15308,-4.27632,4.03809],[-.94687,-1.03525,6.51227],[-1.46913,-4.03635,4.60491],[-1.02434,-3.98985,4.92669],[-.53342,-3.99322,5.1382],[-.76972,-6.09539,4.98588],[-.69961,-5.29185,5.4483],[-.66969,-4.94977,5.50961],[-.63095,-4.6951,5.44937],[-.58322,-4.51798,5.33987],[-1.53717,-4.42321,4.74547],[-1.6156,-4.47594,4.81363],[-1.72905,-4.61868,4.85446],[-1.83862,-4.82875,4.82374],[-2.36825,-3.10624,4.8681],[-7.54224,-1.04928,-2.43132],[0,-1.724,6.60139],[-1.82661,-4.39953,4.39902],[-1.92956,-4.41183,4.49705],[-.59744,-2.01369,5.86646],[-1.40563,-1.7142,5.24109],[-.66245,-1.81932,5.86376],[-2.34234,.57222,4.2943],[-3.32732,.10486,4.11386],[-1.72617,-.91917,5.27336],[-5.1332,7.4856,2.66044],[-4.53864,6.31991,3.68342],[-3.98656,5.10949,4.46631],[-2.16968,-5.44043,4.45587],[-1.39563,5.01196,5.31603],[-1.6195,6.59922,4.92111],[-1.8914,8.23638,4.275],[-4.19583,2.2352,3.3751],[-5.73334,1.41174,2.43173],[-1.85989,2.35576,3.84318],[-4.98861,3.07465,3.08386],[-1.30326,1.41645,4.83109],[-1.30576,-.67278,6.41596],[-6.46517,.93712,1.68987],[-5.25866,.94581,2.97431],[-4.43234,.7221,3.52261],[-3.30068,.86164,3.87278],[-2.43018,1.13149,4.03903],[-1.82073,1.46795,4.22412],[-.56322,2.30769,5.56679],[-6.33814,-.52928,1.88118],[-5.5877,3.20807,2.68784],[-.24262,-1.46286,7.07149],[-1.61125,.33933,4.89542],[-7.74309,2.365,-2.00517],[-1.39114,1.85105,4.449],[-1.78579,-.97828,4.85047],[-4.67096,2.66446,3.08407],[-1.33397,-.28376,6.09705],[-7.2709,-2.89092,-2.25245],[-1.85643,2.58524,3.7579],[-.92339,.07308,6.67194],[-5.00059,-6.13513,1.89252],[-5.08528,-7.17859,.71471],[-7.15929,-.81182,-.07204],[-5.84305,-5.24802,.92409],[-6.84726,3.66292,.7247],[-2.41294,-8.25885,4.11921],[-.17991,-1.68986,6.5733],[-2.10366,-.16395,4.56612],[-6.40757,2.23602,1.56084],[-3.67007,2.36015,3.63523],[-3.17719,2.29427,3.7757],[-2.19612,-4.59832,4.47979],[-6.23488,-1.94443,1.66354],[-1.29292,-9.29592,4.09406],[-3.21065,-8.53328,2.802],[-4.06893,-7.99311,1.92512],[0,6.54539,5.02731],[0,-9.40338,4.26449],[-2.72403,2.3158,3.77715],[-2.28846,2.39889,3.6976],[-1.99831,2.49655,3.68915],[-6.13004,3.39926,2.03852],[-2.28846,2.8865,3.77503],[-2.72403,2.96181,3.87177],[-3.17719,2.96414,3.87697],[-3.67007,2.92771,3.72432],[-4.01839,2.85736,3.48298],[-7.55581,4.10681,-.99192],[-4.01839,2.4837,3.4409],[0,-2.52194,5.93226],[-1.77622,-2.68395,5.21312],[-1.22224,-1.18244,5.95247],[-.73149,-2.53668,5.81534],[0,3.27103,5.23601],[-4.13527,-6.99664,2.67197],[-3.31181,-7.66081,3.38296],[-1.3137,-8.63999,4.70246],[-5.94052,-6.22363,-.63147],[-1.99831,2.74384,3.74403],[-.90145,1.23699,5.75426],[0,-8.76524,4.89144],[-2.30898,-8.9742,3.60907],[-6.95415,-2.43984,-.13116],[-1.09882,-4.45879,5.12073],[-1.18112,-4.58,5.18956],[-1.25582,-4.7879,5.23705],[-1.32509,-5.10651,5.20501],[-1.54639,-5.81939,4.75789],[-1.95375,-4.18389,4.43171],[-2.1178,-4.13709,4.5551],[-2.28534,-4.0512,4.58244],[-2.85016,-3.66572,4.48499],[-5.27854,-2.23894,2.86122],[-.94671,1.90763,5.19678],[-1.31417,3.10491,4.2314],[-1.78,2.86,3.88156],[-1.84511,-4.09888,4.24726],[-5.43619,-4.03048,2.10985],[-.76644,3.18213,4.86145],[-1.93862,-6.61441,4.52108],[0,1.05941,6.7746],[-.51657,1.58357,6.14836],[0,1.72837,6.31675],[-1.24681,.2303,5.68104],[0,-7.94219,5.18117],[0,-6.9915,5.15348],[-.99783,-6.93092,4.97958],[-3.28881,-5.38251,3.79575],[-2.31163,-1.56624,4.59009],[-2.68025,-6.11157,4.09615],[-3.83293,-1.53733,4.13773],[-2.96186,-2.27421,4.44094],[-4.3869,-2.68329,3.64389],[-1.2173,-7.83447,4.96929],[-1.54237,-.13684,5.20101],[-3.87838,-6.04176,3.31108],[-3.08404,-6.80984,3.81419],[-3.74732,-4.50354,3.72645],[-6.09413,-3.20599,1.47348],[-4.58899,-4.72873,2.98322],[-6.58323,-3.94127,.07027],[-3.49258,-3.19582,4.1302],[-1.25554,.80234,5.30755],[-1.12612,-.9336,6.53878],[-1.44311,-1.14277,5.90513],[-.92304,-.52904,7.00342],[-1.75539,3.52912,4.3277],[-2.63259,3.71383,4.36463],[-3.38806,3.72198,4.30903],[-4.07577,3.67541,4.07606],[-4.62291,3.47469,3.64632],[-5.17175,2.53575,2.67087],[-7.29733,.76317,-.04877],[-4.70683,1.651,3.10953],[-4.07171,1.47682,3.47694],[-3.26982,1.47066,3.73195],[-2.52757,1.61731,3.86544],[-1.97089,1.85851,3.96178],[-1.57954,2.09794,4.085],[-7.66418,.67313,-2.43587],[-1.39704,-1.34014,5.63038],[-.88484,.65874,6.23323],[-.7671,-.96803,7.07793],[-.46021,-1.33411,6.78745],[-.74862,-1.06799,6.7983],[-1.23641,-1.58557,5.48049],[-.38731,-1.40999,6.95771],[-.31993,-1.60793,6.50868],[-1.63963,2.5563,3.86374],[-1.25565,2.46714,4.2038],[-1.03136,2.38266,4.61585],[-4.25308,2.7723,3.3153],[-4.53,2.91,3.33968],[.46393,.95536,6.63358],[4.25308,2.57765,3.2797],[.41611,-1.46645,6.44766],[7.08796,5.4348,.09962],[2.62864,2.0359,3.84812],[3.19836,1.98582,3.79695],[3.77515,2.0394,3.64619],[4.46582,2.42295,3.15517],[2.16429,2.18987,3.85182],[3.20823,3.22393,4.11582],[2.6738,3.20534,4.0922],[3.74519,3.16529,3.97241],[4.16102,3.05907,3.71955],[5.06201,1.93442,2.77609],[2.26666,-7.42577,4.38981],[4.44586,2.66399,3.17342],[7.21453,2.26301,.07315],[5.79979,2.34955,2.20406],[2.84494,-.72087,4.43313],[.71145,-3.32936,5.87704],[.60603,-3.92456,5.44492],[1.43161,-3.50095,5.49619],[1.91491,-3.80315,5.02893],[1.13104,-3.97394,5.18965],[1.56355,-4.08276,4.84226],[2.65011,-5.00365,4.18848],[.42705,-1.09413,7.36053],[.4964,-.47566,7.44036],[5.25331,3.88158,3.36316],[1.7187,.97461,4.55836],[1.60863,-.94252,5.81419],[1.65127,-.61087,5.58132],[4.7655,-.70155,3.53463],[.47831,.29577,7.10101],[3.73496,4.50823,4.55045],[4.5886,4.30204,4.04848],[6.27933,6.61543,1.42585],[1.22094,4.14217,5.10604],[2.19349,3.10032,4.00058],[3.10264,-4.35298,4.0959],[6.71968,-4.78864,-1.7454],[1.19382,-1.3068,5.73775],[.72977,-1.59371,5.83321],[2.45621,-4.34262,4.28388],[2.20482,-4.30451,4.1625],[4.98589,4.80246,3.75198],[1.59229,-1.25771,5.45695],[2.64455,4.52465,4.92156],[2.76029,5.10097,5.01599],[3.52396,8.00598,3.72916],[5.59976,5.71547,2.72426],[3.06393,6.56614,4.52998],[5.72097,4.25458,2.83085],[6.37439,4.78559,1.59169],[.67273,-3.68802,5.7378],[1.26256,-3.78769,5.41778],[1.73255,-3.95277,5.00058],[1.04362,-1.46497,5.66246],[2.32123,-4.32907,4.25816],[2.05685,-4.47767,4.52088],[2.15308,-4.27632,4.03809],[.94687,-1.03525,6.51227],[1.46913,-4.03635,4.60491],[1.02434,-3.98985,4.92669],[.53342,-3.99322,5.1382],[.76972,-6.09539,4.98588],[.69961,-5.29185,5.4483],[.66969,-4.94977,5.50961],[.63095,-4.6951,5.44937],[.58322,-4.51798,5.33987],[1.53717,-4.42321,4.74547],[1.6156,-4.47594,4.81363],[1.72905,-4.61868,4.85446],[1.83862,-4.82875,4.82374],[2.36825,-3.10624,4.8681],[7.54224,-1.04928,-2.43132],[1.82661,-4.39953,4.39902],[1.92956,-4.41183,4.49705],[.59744,-2.01369,5.86646],[1.40563,-1.7142,5.24109],[.66245,-1.81932,5.86376],[2.34234,.57222,4.2943],[3.32732,.10486,4.11386],[1.72617,-.91917,5.27336],[5.1332,7.4856,2.66044],[4.53864,6.31991,3.68342],[3.98656,5.10949,4.46631],[2.16968,-5.44043,4.45587],[1.39563,5.01196,5.31603],[1.6195,6.59922,4.92111],[1.8914,8.23638,4.275],[4.19583,2.2352,3.3751],[5.73334,1.41174,2.43173],[1.85989,2.35576,3.84318],[4.98861,3.07465,3.08386],[1.30326,1.41645,4.83109],[1.30576,-.67278,6.41596],[6.46517,.93712,1.68987],[5.25866,.94581,2.97431],[4.43234,.7221,3.52261],[3.30068,.86164,3.87278],[2.43018,1.13149,4.03903],[1.82073,1.46795,4.22412],[.56322,2.30769,5.56679],[6.33814,-.52928,1.88118],[5.5877,3.20807,2.68784],[.24262,-1.46286,7.07149],[1.61125,.33933,4.89542],[7.74309,2.365,-2.00517],[1.39114,1.85105,4.449],[1.78579,-.97828,4.85047],[4.67096,2.66446,3.08407],[1.33397,-.28376,6.09705],[7.2709,-2.89092,-2.25245],[1.85643,2.58524,3.7579],[.92339,.07308,6.67194],[5.00059,-6.13513,1.89252],[5.08528,-7.17859,.71471],[7.15929,-.81182,-.07204],[5.84305,-5.24802,.92409],[6.84726,3.66292,.7247],[2.41294,-8.25885,4.11921],[.17991,-1.68986,6.5733],[2.10366,-.16395,4.56612],[6.40757,2.23602,1.56084],[3.67007,2.36015,3.63523],[3.17719,2.29427,3.7757],[2.19612,-4.59832,4.47979],[6.23488,-1.94443,1.66354],[1.29292,-9.29592,4.09406],[3.21065,-8.53328,2.802],[4.06893,-7.99311,1.92512],[2.72403,2.3158,3.77715],[2.28846,2.39889,3.6976],[1.99831,2.49655,3.68915],[6.13004,3.39926,2.03852],[2.28846,2.8865,3.77503],[2.72403,2.96181,3.87177],[3.17719,2.96414,3.87697],[3.67007,2.92771,3.72432],[4.01839,2.85736,3.48298],[7.55581,4.10681,-.99192],[4.01839,2.4837,3.4409],[1.77622,-2.68395,5.21312],[1.22224,-1.18244,5.95247],[.73149,-2.53668,5.81534],[4.13527,-6.99664,2.67197],[3.31181,-7.66081,3.38296],[1.3137,-8.63999,4.70246],[5.94052,-6.22363,-.63147],[1.99831,2.74384,3.74403],[.90145,1.23699,5.75426],[2.30898,-8.9742,3.60907],[6.95415,-2.43984,-.13116],[1.09882,-4.45879,5.12073],[1.18112,-4.58,5.18956],[1.25582,-4.7879,5.23705],[1.32509,-5.10651,5.20501],[1.54639,-5.81939,4.75789],[1.95375,-4.18389,4.43171],[2.1178,-4.13709,4.5551],[2.28534,-4.0512,4.58244],[2.85016,-3.66572,4.48499],[5.27854,-2.23894,2.86122],[.94671,1.90763,5.19678],[1.31417,3.10491,4.2314],[1.78,2.86,3.88156],[1.84511,-4.09888,4.24726],[5.43619,-4.03048,2.10985],[.76644,3.18213,4.86145],[1.93862,-6.61441,4.52108],[.51657,1.58357,6.14836],[1.24681,.2303,5.68104],[.99783,-6.93092,4.97958],[3.28881,-5.38251,3.79575],[2.31163,-1.56624,4.59009],[2.68025,-6.11157,4.09615],[3.83293,-1.53733,4.13773],[2.96186,-2.27421,4.44094],[4.3869,-2.68329,3.64389],[1.2173,-7.83447,4.96929],[1.54237,-.13684,5.20101],[3.87838,-6.04176,3.31108],[3.08404,-6.80984,3.81419],[3.74732,-4.50354,3.72645],[6.09413,-3.20599,1.47348],[4.58899,-4.72873,2.98322],[6.58323,-3.94127,.07027],[3.49258,-3.19582,4.1302],[1.25554,.80234,5.30755],[1.12612,-.9336,6.53878],[1.44311,-1.14277,5.90513],[.92304,-.52904,7.00342],[1.75539,3.52912,4.3277],[2.63259,3.71383,4.36463],[3.38806,3.72198,4.30903],[4.07577,3.67541,4.07606],[4.62291,3.47469,3.64632],[5.17175,2.53575,2.67087],[7.29733,.76317,-.04877],[4.70683,1.651,3.10953],[4.07171,1.47682,3.47694],[3.26982,1.47066,3.73195],[2.52757,1.61731,3.86544],[1.97089,1.85851,3.96178],[1.57954,2.09794,4.085],[7.66418,.67313,-2.43587],[1.39704,-1.34014,5.63038],[.88484,.65874,6.23323],[.7671,-.96803,7.07793],[.46021,-1.33411,6.78745],[.74862,-1.06799,6.7983],[1.23641,-1.58557,5.48049],[.38731,-1.40999,6.95771],[.31993,-1.60793,6.50868],[1.63963,2.5563,3.86374],[1.25565,2.46714,4.2038],[1.03136,2.38266,4.61585],[4.25308,2.7723,3.3153],[4.53,2.91,3.33968]],tris:[[127,34,139],[11,0,37],[232,231,120],[72,37,39],[128,121,47],[232,121,128],[104,69,67],[175,171,148],[118,50,101],[73,39,40],[9,151,108],[48,115,131],[194,204,211],[74,40,185],[80,42,183],[40,92,186],[230,229,118],[202,212,214],[83,18,17],[76,61,146],[160,29,30],[56,157,173],[106,204,194],[135,214,192],[203,165,98],[21,71,68],[51,45,4],[144,24,23],[77,146,91],[205,50,187],[201,200,18],[91,106,182],[90,91,181],[85,84,17],[206,203,36],[148,171,140],[92,40,39],[193,189,244],[159,158,28],[247,246,161],[236,3,196],[54,68,104],[193,168,8],[117,228,31],[189,193,55],[98,97,99],[126,47,100],[166,79,218],[155,154,26],[209,49,131],[135,136,150],[47,126,217],[223,52,53],[45,51,134],[211,170,140],[67,69,108],[43,106,91],[230,119,120],[226,130,247],[63,53,52],[238,20,242],[46,70,156],[78,62,96],[46,53,63],[143,34,227],[123,117,111],[44,125,19],[236,134,51],[216,206,205],[154,153,22],[39,37,167],[200,201,208],[36,142,100],[57,212,202],[20,60,99],[28,158,157],[35,226,113],[160,159,27],[204,202,210],[113,225,46],[43,202,204],[62,76,77],[137,123,116],[41,38,72],[203,129,142],[64,98,240],[49,102,64],[41,73,74],[212,216,207],[42,74,184],[169,170,211],[170,149,176],[105,66,69],[122,6,168],[123,147,187],[96,77,90],[65,55,107],[89,90,180],[101,100,120],[63,105,104],[93,137,227],[15,86,85],[129,102,49],[14,87,86],[55,8,9],[100,47,121],[145,23,22],[88,89,179],[6,122,196],[88,95,96],[138,172,136],[215,58,172],[115,48,219],[42,80,81],[195,3,51],[43,146,61],[171,175,199],[81,82,38],[53,46,225],[144,163,110],[52,65,66],[229,228,117],[34,127,234],[107,108,69],[109,108,151],[48,64,235],[62,78,191],[129,209,126],[111,35,143],[117,123,50],[222,65,52],[19,125,141],[221,55,65],[3,195,197],[25,7,33],[220,237,44],[70,71,139],[122,193,245],[247,130,33],[71,21,162],[170,169,150],[188,174,196],[216,186,92],[2,97,167],[141,125,241],[164,167,37],[72,38,12],[38,82,13],[63,68,71],[226,35,111],[101,50,205],[206,92,165],[209,198,217],[165,167,97],[220,115,218],[133,112,243],[239,238,241],[214,135,169],[190,173,133],[171,208,32],[125,44,237],[86,87,178],[85,86,179],[84,85,180],[83,84,181],[201,83,182],[137,93,132],[76,62,183],[61,76,184],[57,61,185],[212,57,186],[214,207,187],[34,143,156],[79,239,237],[123,137,177],[44,1,4],[201,194,32],[64,102,129],[213,215,138],[59,166,219],[242,99,97],[2,94,141],[75,59,235],[24,110,228],[25,130,226],[23,24,229],[22,23,230],[26,22,231],[112,26,232],[189,190,243],[221,56,190],[28,56,221],[27,28,222],[29,27,223],[30,29,224],[247,30,225],[238,79,20],[166,59,75],[60,75,240],[147,177,215],[20,79,166],[187,147,213],[112,233,244],[233,128,245],[128,114,188],[114,217,174],[131,115,220],[217,198,236],[198,131,134],[177,132,58],[143,35,124],[110,163,7],[228,110,25],[356,389,368],[11,302,267],[452,350,349],[302,303,269],[357,343,277],[452,453,357],[333,332,297],[175,152,377],[347,348,330],[303,304,270],[9,336,337],[278,279,360],[418,262,431],[304,408,409],[310,415,407],[270,409,410],[450,348,347],[422,430,434],[313,314,17],[306,307,375],[387,388,260],[286,414,398],[335,406,418],[364,367,416],[423,358,327],[251,284,298],[281,5,4],[373,374,253],[307,320,321],[425,427,411],[421,313,18],[321,405,406],[320,404,405],[315,16,17],[426,425,266],[377,400,369],[322,391,269],[417,465,464],[386,257,258],[466,260,388],[456,399,419],[284,332,333],[417,285,8],[346,340,261],[413,441,285],[327,460,328],[355,371,329],[392,439,438],[382,341,256],[429,420,360],[364,394,379],[277,343,437],[443,444,283],[275,440,363],[431,262,369],[297,338,337],[273,375,321],[450,451,349],[446,342,467],[293,334,282],[458,461,462],[276,353,383],[308,324,325],[276,300,293],[372,345,447],[352,345,340],[274,1,19],[456,248,281],[436,427,425],[381,256,252],[269,391,393],[200,199,428],[266,330,329],[287,273,422],[250,462,328],[258,286,384],[265,353,342],[387,259,257],[424,431,430],[342,353,276],[273,335,424],[292,325,307],[366,447,345],[271,303,302],[423,266,371],[294,455,460],[279,278,294],[271,272,304],[432,434,427],[272,407,408],[394,430,431],[395,369,400],[334,333,299],[351,417,168],[352,280,411],[325,319,320],[295,296,336],[319,403,404],[330,348,349],[293,298,333],[323,454,447],[15,16,315],[358,429,279],[14,15,316],[285,336,9],[329,349,350],[374,380,252],[318,402,403],[6,197,419],[318,319,325],[367,364,365],[435,367,397],[344,438,439],[272,271,311],[195,5,281],[273,287,291],[396,428,199],[311,271,268],[283,444,445],[373,254,339],[282,334,296],[449,347,346],[264,447,454],[336,296,299],[338,10,151],[278,439,455],[292,407,415],[358,371,355],[340,345,372],[346,347,280],[442,443,282],[19,94,370],[441,442,295],[248,419,197],[263,255,359],[440,275,274],[300,383,368],[351,412,465],[263,467,466],[301,368,389],[395,378,379],[412,351,419],[436,426,322],[2,164,393],[370,462,461],[164,0,267],[302,11,12],[268,12,13],[293,300,301],[446,261,340],[330,266,425],[426,423,391],[429,355,437],[391,327,326],[440,457,438],[341,382,362],[459,457,461],[434,430,394],[414,463,362],[396,369,262],[354,461,457],[316,403,402],[315,404,403],[314,405,404],[313,406,405],[421,418,406],[366,401,361],[306,408,407],[291,409,408],[287,410,409],[432,436,410],[434,416,411],[264,368,383],[309,438,457],[352,376,401],[274,275,4],[421,428,262],[294,327,358],[433,416,367],[289,455,439],[462,370,326],[2,326,370],[305,460,455],[254,449,448],[255,261,446],[253,450,449],[252,451,450],[256,452,451],[341,453,452],[413,464,463],[441,413,414],[258,442,441],[257,443,442],[259,444,443],[260,445,444],[467,342,445],[459,458,250],[289,392,290],[290,328,460],[376,433,435],[250,290,392],[411,416,433],[341,463,464],[453,464,465],[357,465,412],[343,412,399],[360,363,440],[437,399,456],[420,456,363],[401,435,288],[372,383,353],[339,255,249],[448,261,255],[133,243,190],[133,155,112],[33,246,247],[33,130,25],[398,384,286],[362,398,414],[362,463,341],[263,359,467],[263,249,255],[466,467,260],[75,60,166],[238,239,79],[162,127,139],[72,11,37],[121,232,120],[73,72,39],[114,128,47],[233,232,128],[103,104,67],[152,175,148],[119,118,101],[74,73,40],[107,9,108],[49,48,131],[32,194,211],[184,74,185],[191,80,183],[185,40,186],[119,230,118],[210,202,214],[84,83,17],[77,76,146],[161,160,30],[190,56,173],[182,106,194],[138,135,192],[129,203,98],[54,21,68],[5,51,4],[145,144,23],[90,77,91],[207,205,187],[83,201,18],[181,91,182],[180,90,181],[16,85,17],[205,206,36],[176,148,140],[165,92,39],[245,193,244],[27,159,28],[30,247,161],[174,236,196],[103,54,104],[55,193,8],[111,117,31],[221,189,55],[240,98,99],[142,126,100],[219,166,218],[112,155,26],[198,209,131],[169,135,150],[114,47,217],[224,223,53],[220,45,134],[32,211,140],[109,67,108],[146,43,91],[231,230,120],[113,226,247],[105,63,52],[241,238,242],[124,46,156],[95,78,96],[70,46,63],[116,143,227],[116,123,111],[1,44,19],[3,236,51],[207,216,205],[26,154,22],[165,39,167],[199,200,208],[101,36,100],[43,57,202],[242,20,99],[56,28,157],[124,35,113],[29,160,27],[211,204,210],[124,113,46],[106,43,204],[96,62,77],[227,137,116],[73,41,72],[36,203,142],[235,64,240],[48,49,64],[42,41,74],[214,212,207],[183,42,184],[210,169,211],[140,170,176],[104,105,69],[193,122,168],[50,123,187],[89,96,90],[66,65,107],[179,89,180],[119,101,120],[68,63,104],[234,93,227],[16,15,85],[209,129,49],[15,14,86],[107,55,9],[120,100,121],[153,145,22],[178,88,179],[197,6,196],[89,88,96],[135,138,136],[138,215,172],[218,115,219],[41,42,81],[5,195,51],[57,43,61],[208,171,199],[41,81,38],[224,53,225],[24,144,110],[105,52,66],[118,229,117],[227,34,234],[66,107,69],[10,109,151],[219,48,235],[183,62,191],[142,129,126],[116,111,143],[118,117,50],[223,222,52],[94,19,141],[222,221,65],[196,3,197],[45,220,44],[156,70,139],[188,122,245],[139,71,162],[149,170,150],[122,188,196],[206,216,92],[164,2,167],[242,141,241],[0,164,37],[11,72,12],[12,38,13],[70,63,71],[31,226,111],[36,101,205],[203,206,165],[126,209,217],[98,165,97],[237,220,218],[237,239,241],[210,214,169],[140,171,32],[241,125,237],[179,86,178],[180,85,179],[181,84,180],[182,83,181],[194,201,182],[177,137,132],[184,76,183],[185,61,184],[186,57,185],[216,212,186],[192,214,187],[139,34,156],[218,79,237],[147,123,177],[45,44,4],[208,201,32],[98,64,129],[192,213,138],[235,59,219],[141,242,97],[97,2,141],[240,75,235],[229,24,228],[31,25,226],[230,23,229],[231,22,230],[232,26,231],[233,112,232],[244,189,243],[189,221,190],[222,28,221],[223,27,222],[224,29,223],[225,30,224],[113,247,225],[99,60,240],[213,147,215],[60,20,166],[192,187,213],[243,112,244],[244,233,245],[245,128,188],[188,114,174],[134,131,220],[174,217,236],[236,198,134],[215,177,58],[156,143,124],[25,110,7],[31,228,25],[264,356,368],[0,11,267],[451,452,349],[267,302,269],[350,357,277],[350,452,357],[299,333,297],[396,175,377],[280,347,330],[269,303,270],[151,9,337],[344,278,360],[424,418,431],[270,304,409],[272,310,407],[322,270,410],[449,450,347],[432,422,434],[18,313,17],[291,306,375],[259,387,260],[424,335,418],[434,364,416],[391,423,327],[301,251,298],[275,281,4],[254,373,253],[375,307,321],[280,425,411],[200,421,18],[335,321,406],[321,320,405],[314,315,17],[423,426,266],[396,377,369],[270,322,269],[413,417,464],[385,386,258],[248,456,419],[298,284,333],[168,417,8],[448,346,261],[417,413,285],[326,327,328],[277,355,329],[309,392,438],[381,382,256],[279,429,360],[365,364,379],[355,277,437],[282,443,283],[281,275,363],[395,431,369],[299,297,337],[335,273,321],[348,450,349],[359,446,467],[283,293,282],[250,458,462],[300,276,383],[292,308,325],[283,276,293],[264,372,447],[346,352,340],[354,274,19],[363,456,281],[426,436,425],[380,381,252],[267,269,393],[421,200,428],[371,266,329],[432,287,422],[290,250,328],[385,258,384],[446,265,342],[386,387,257],[422,424,430],[445,342,276],[422,273,424],[306,292,307],[352,366,345],[268,271,302],[358,423,371],[327,294,460],[331,279,294],[303,271,304],[436,432,427],[304,272,408],[395,394,431],[378,395,400],[296,334,299],[6,351,168],[376,352,411],[307,325,320],[285,295,336],[320,319,404],[329,330,349],[334,293,333],[366,323,447],[316,15,315],[331,358,279],[317,14,316],[8,285,9],[277,329,350],[253,374,252],[319,318,403],[351,6,419],[324,318,325],[397,367,365],[288,435,397],[278,344,439],[310,272,311],[248,195,281],[375,273,291],[175,396,199],[312,311,268],[276,283,445],[390,373,339],[295,282,296],[448,449,346],[356,264,454],[337,336,299],[337,338,151],[294,278,455],[308,292,415],[429,358,355],[265,340,372],[352,346,280],[295,442,282],[354,19,370],[285,441,295],[195,248,197],[457,440,274],[301,300,368],[417,351,465],[251,301,389],[394,395,379],[399,412,419],[410,436,322],[326,2,393],[354,370,461],[393,164,267],[268,302,12],[312,268,13],[298,293,301],[265,446,340],[280,330,425],[322,426,391],[420,429,437],[393,391,326],[344,440,438],[458,459,461],[364,434,394],[428,396,262],[274,354,457],[317,316,402],[316,315,403],[315,314,404],[314,313,405],[313,421,406],[323,366,361],[292,306,407],[306,291,408],[291,287,409],[287,432,410],[427,434,411],[372,264,383],[459,309,457],[366,352,401],[1,274,4],[418,421,262],[331,294,358],[435,433,367],[392,289,439],[328,462,326],[94,2,370],[289,305,455],[339,254,448],[359,255,446],[254,253,449],[253,252,450],[252,256,451],[256,341,452],[414,413,463],[286,441,414],[286,258,441],[258,257,442],[257,259,443],[259,260,444],[260,467,445],[309,459,250],[305,289,290],[305,290,460],[401,376,435],[309,250,392],[376,411,433],[453,341,464],[357,453,465],[343,357,412],[437,343,399],[344,360,440],[420,437,456],[360,420,363],[361,401,288],[265,372,353],[390,339,249],[339,448,255]],brows:[[46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107],[276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]],mouth:[[61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]],eyes:[[263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362],[33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]],oval:[[10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]]};var ro=new U(...He.points[168]),ao=new U(...He.points[10]).distanceTo(new U(...He.points[152])),Ge={points:He.points.map(s=>new U(...s).sub(ro).divideScalar(ao)),view:new ae,hidden:[]},pe=180/Math.PI,ne=(s,e=2)=>Number.isFinite(s)?+s.toFixed(e):null,Li=s=>new U(s.x,-s.y,-s.z),Le=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y,s.z-e.z),Zn=s=>new ae().setFromEuler(new we(...s,"YXZ"));function oo(s){let e=s.rot;if(!e||e.length!==16||e.some(i=>!Number.isFinite(i)))return null;let t=new fe().fromArray(e),n=new fe().extractRotation(t);return!Number.isFinite(n.determinant())||Math.abs(n.determinant()-1)>.02?null:new ae().setFromRotationMatrix(n).normalize()}function Di(s,e,t){let n=oo(s);if(!n)return null;let{mesh:i,t:r}=s,a=Li(i[168]),o=Le(i[10],i[152]);if(!(o>=30&&o<s.s*1.8)||!i.every(H=>Number.isFinite(H.x+H.y+H.z)))return null;let c=new we().setFromQuaternion(n,"YXZ"),l=i[33],h=i[263],u=i[1],d=h.x-l.x,f=h.y-l.y,p=d*d+f*f,m=((u.x-(l.x+h.x)/2)*d+(u.y-(l.y+h.y)/2)*f)/p,x=Ge.points,g=(x[1].z-(x[33].z+x[263].z)/2)/x[33].distanceTo(x[263]),v=Math.atan2(m,g),y=c.y*pe;if(p>120&&Math.abs(c.x*pe)<29&&Math.abs(v-c.y)*pe<22&&c.y*v>0&&!s.covered?.some(H=>H==="eyes"||H==="nose")){let H=Y((Math.abs(y)-6)/27,0,1)*.56;c.y=c.y*(1-H)+v*H,n.setFromEuler(c)}let T=n.clone().invert(),w=i.map(H=>Li(H).sub(a).multiplyScalar(1/o).applyQuaternion(T)),S=[-c.x*pe,c.y*pe,-c.z*pe];if(S.some(H=>!Number.isFinite(H))||Math.abs(S[1])>103||Math.abs(S[0])>85)return null;let b=e&&r-e.t>0&&r-e.t<.5&&e.segment===s.segment,N=b&&!e.coarse&&Math.abs(e.yaw-S[1])<36,P=N?Y(1-Math.exp(-(r-e.t)/(Math.abs(S[1]-e.yaw)>3?.043:.069)),.27,.96):1,z=N?e.view.clone().slerp(n,P):n.clone(),I=new we().setFromQuaternion(z,"YXZ"),R=ne(I.y*pe,1),A=ne(-I.x*pe,1),L=ne(-I.z*pe,1),C=i.some(H=>H.x<0||H.y<0||H.x>=t.w||H.y>=t.h),O=Le(i[33],i[263]),V=o<68||O<28,re=o<46||O<20,oe=Math.abs(R)>53,ve=Math.abs(R)>30,me=!!s.covered?.length,ke=b?e.template:null,Ze=b?e.frontCount:0,Ee=b?e.front:null;Math.abs(R)<15&&Math.abs(A)<22&&!V&&!C&&!me?(Ze++,Ee=w.map((H,ge)=>Ee?.[ge]?Ee[ge].clone().lerp(H,.2):H.clone()),Ze>=3&&(ke=Ee)):ke||(Ze=0,Ee=null);let ci=w.map((H,ge)=>{let Pt=Y((Math.abs(R)-26)/40,0,1),Lt=ve&&H.x*Math.sign(R)>.3-.34*Pt,ns=i[ge].x<=0||i[ge].y<=0||i[ge].x>=t.w-1||i[ge].y>=t.h-1;return Lt||ns||s.covered?.includes("eyes")&&H.y>-.085&&H.y<.1||s.covered?.includes("mouth")&&H.y<-.19||s.covered?.includes("nose")&&H.y<0&&H.y>-.25||s.covered?.includes("brows")&&H.y>.015}),es=w.map((H,ge)=>{let Pt=N?e.points[ge]:null,Lt=Pt?Pt.clone().lerp(H,Math.max(P,.6)):H.clone();return ke&&ci[ge]&&!me&&!C&&Lt.lerp(ke[ge],Y((Math.abs(R)-30)/30,0,.88)),Lt}),ts=C?"Cropped":re?"Low detail":me?"Hand overlap":V?"Small face":oe?"Profile":ve?"Three-quarter":"Front";return{points:es,view:z,yaw:R,pitch:A,roll:L,netYaw:ne(y,2),scale:ne(o,0),turnStrength:Math.abs(S[1]),small:V,side:oe,weak:re,covered:me,cropped:C,hidden:ci,frontCount:Ze,template:ke,front:Ee,reason:ts,t:r,segment:s.segment}}function Ni(s,e,t){let n=s.profile,i=s.t,r=e&&i-e.t<.47&&e.segment===s.segment,a=r?e.template??e.priorPoints??(!e.coarse&&!e.small&&!e.covered?e.points:null):null,o=r?e.template:null,c=a??Ge.points,l=n.dir*n.display,h=Zn([0,l/pe,0]),u=c[1].clone().applyQuaternion(h),d=n.dir>0?[33,133]:[263,362],f=n.dir>0?61:291,m=[c[d[0]].clone().lerp(c[d[1]],.5),c[1].clone(),c[f].clone()].map(C=>C.applyQuaternion(h).sub(u)),x=n.points[2],g=0,v=0,y=0;for(let C of[0,2]){let O=m[C],V=n.anchors[C],re=V.x-x.x,oe=x.y-V.y;g+=O.x*re+O.y*oe,v+=O.x*oe-O.y*re,y+=O.x*O.x+O.y*O.y}let T=Y(Math.hypot(g,v)/Math.max(y,.001),s.h*.74,s.h*1.18),w=Y(Math.atan2(v,g),-.42,.42),S=Zn([0,0,w]).multiply(h),b=S.clone().invert(),N=c[1].clone().applyQuaternion(S),P=(C,O=0)=>new U((C.x-x.x)/T,(x.y-C.y)/T,O).add(N).applyQuaternion(b),z=n.anchors.some(C=>C.x<1||C.y<1||C.x>=t.w-1||C.y>=t.h-1),I=!z&&!n.covered,R=I?n.anchors.map((C,O)=>P(C,m[O].z)):[],A=I?n.contour.map(C=>P(C)):[],L=c.map(()=>!0);return{points:c,coarse:!0,view:S,yaw:null,range:n.range,dir:n.dir,pitch:null,roll:null,scale:ne(T,0),small:s.s<68,side:!0,weak:!0,covered:!!n.covered,cropped:z,hidden:L,template:o,front:o,priorPoints:a,frontCount:o?3:0,measured:R,contour:A,anchorSource:a?"tracked":"reference",confidence:ne(n.confidence,3),reason:n.covered?"Hand overlap":z?"Cropped":"Profile estimate",t:i,segment:s.segment}}function Ui(s,e,t){let n=e.follow?s.view.clone():new ae,i=Zn([e.y/pe,(t?-1:1)*e.x/pe,0]);n.premultiply(i);let r=u=>{let d=u.clone().applyQuaternion(n);return[t?-d.x:d.x,-d.y,d.z]},a=s.points.map(r),o=s.measured?.map(r)??[],c=s.contour?.map(r)??[],l=a.map(u=>u[0]),h=a.map(u=>u[1]);return{points:a,measured:o,contour:c,cx:(Math.max(...l)+Math.min(...l))/2,cy:(Math.max(...h)+Math.min(...h))/2}}function Fi(s,e){let t=["# Speaker Lens. Monocular 3D estimate. +Y up. +Z toward lens.","# Normalized to forehead-chin length. Vertex numbers are 1-based.","# Reduced visibility "+s.hidden.flatMap((n,i)=>n?[i+1]:[]).join(" ")];for(let n of s.points)t.push("v "+[n.x,n.y,n.z].map(i=>i.toFixed(6)).join(" "));for(let n of[!1,!0]){t.push("g "+(n?"less_visible":"camera_side"));for(let i of e.tris)i.some(r=>s.hidden[r])===n&&t.push("f "+i.map(r=>r+1).join(" "))}t.push("g irises");for(let n=468;n<478;n++)t.push("p "+(n+1));return t.join(`
`)+`
`}var Oi=["Anger","Disgust","Fear","Smile","Neutral","Sadness","Surprise"],lo=s=>Math.max(0,Math.min(1,s)),ki=s=>Math.round(s*1e3)/1e3,W=(s,e,t)=>lo((s-e)/(t-e));function $n(s){let e=!!s?.motionOnly&&!s.logits;if(!s?.blend||!s.face||s.people!==1||s.covered?.length||Math.abs(s.face.turn)>.45||!e&&(!s.logits?.every(Number.isFinite)||s.logits.length!==7)||s.mesh?.length!==478)return null;let t=s.blend,n=p=>[t[p+"Left"]??0,t[p+"Right"]??0],i=p=>n(p).reduce((m,x)=>(m+x)/2),r=p=>Math.min(...n(p)),a=p=>Math.max(...n(p)),o=p=>a(p)-r(p),c=null,l=null;if(!e){let p=Math.max(...s.logits),m=s.logits.map(v=>Math.exp((v-p)/3)),x=m.reduce((v,y)=>v+y),g=m.map((v,y)=>[y,v/x]).sort((v,y)=>y[1]-v[1]);c=g[0][1]-g[1][1]>=.095&&g[0][1]>.35?Oi[g[0][0]]:null,l=Object.fromEntries(Oi.map((v,y)=>[v,ki(m[y]/x)]))}let h=Math.min(i("browDown"),r("browDown")*1.4),u=Math.max(t.jawOpen??0,(s.face.open??0)*.9),d=Math.max(i("mouthPress")*2,t.mouthRollUpper*1.9,t.mouthRollLower*1.7,t.mouthPucker*.77),f={smile:W(i("mouthSmile"),.06,.46),broad:W(r("mouthSmile"),.42,.77),lift:W(Math.max(i("browOuterUp"),t.browInnerUp),.26,.58),inner:W(t.browInnerUp,.32,.69),knit:W(h,.065,.28),narrow:W(i("eyeSquint"),.415,.72)*(1-W(r("eyeBlink"),.74,.96)),wide:W(i("eyeWide"),.018,.24),close:W(r("eyeBlink"),.4,.85),wink:Math.min(W(o("eyeBlink"),.29,.65),W(a("eyeBlink"),.56,.87)),part:W(u,.046,.16),open:W(u,.115,.32),shut:1-W(u,.015,.106),tight:W(d,.15,.52)*(1-W(u,.035,.17)),press:W(Math.max(i("mouthPress")*1.9,t.mouthRollUpper,t.mouthRollLower),.07,.29),round:W(Math.max(t.mouthPucker,t.mouthFunnel*1.25),.26,.75),upper:W(Math.max(i("mouthUpperUp"),i("noseSneer")*1.4),.14,.49),sneer:W(Math.max(o("mouthUpperUp"),o("noseSneer")),.12,.35),down:W(i("mouthFrown"),.025,.29),pull:W(i("mouthStretch"),.03,.28),sideways:W(Math.max(t.mouthLeft,t.mouthRight,o("mouthSmile")),.13,.42),tilted:W(o("browOuterUp"),.24,.54),puff:W(t.cheekPuff,.15,.6),flat:1-W(i("mouthSmile"),.09,.36)};return f.rest=1-Math.max(f.knit,f.close,f.lift,f.narrow*.76,f.wide,f.wink,f.tilted),Object.values(f).every(Number.isFinite)?{v:Object.fromEntries(Object.entries(f).map(([p,m])=>[p,ki(m)])),model:l,leader:c,...e?{motionOnly:!0}:{}}:null}var co={smile:"Lift lip corners",broad:"Widen smile",lift:"Lift brows",inner:"Raise inner brows",knit:"Draw brows together",narrow:"Narrow eyes",wide:"Open eyes wider",close:"Close eyes",wink:"Close one eye",part:"Part lips",open:"Lower jaw",shut:"Close mouth",tight:"Firm lips",press:"Press lips",round:"Round lips",upper:"Raise upper lip",sneer:"Lift one side of lip",down:"Lower corners",pull:"Stretch lips sideways",sideways:"Pull one corner",tilted:"Lift one brow",puff:"Puff cheeks",flat:"Relax corners",rest:"Relax brow and eyes"},ho={Neutral:"rest flat",Smile:"smile",Surprise:"lift wide part",Anger:"knit narrow tight shut press",Disgust:"upper narrow flat",Fear:"inner wide pull",Sadness:"inner down",Delight:"smile lift part",Amusement:"smile narrow",Laughter:"broad narrow open","Wry smile":"smile sideways","Suppressed smile":"smile press shut","Worried smile":"smile inner knit","Playful wink":"wink smile",Relief:"close smile",Awe:"lift round part",Alarm:"knit wide part",Disbelief:"tilted wide",Doubt:"tilted narrow",Concern:"inner knit flat",Frustration:"knit press shut",Grimace:"pull upper narrow",Skepticism:"tilted sideways",Disapproval:"down narrow",Pout:"round down",Exasperation:"lift close","Mock outrage":"knit wide round","Sly grin":"sideways smile narrow","Tensed grin":"smile pull knit","Puffed cheeks":"puff shut"},xt=Object.fromEntries(Object.entries(ho).map(([s,e])=>[s,e.split(" ")]));function Jn(s,e){let t=xt[e];if(!Array.isArray(t))return null;let n=t.map(i=>({key:i,label:co[i],value:s?s.v[i]:null,met:!!s&&s.v[i]>=uo(i)}));return{name:e,items:n,hit:n.filter(i=>i.met).length,missing:!s}}var uo=s=>({press:.32,narrow:.42,smile:.54,shut:.62,flat:.6,upper:.6,wide:.5,open:.48,rest:.64})[s]??.52;var fo=["#81afff","#ffdb29","#ff5d58","#ff8271","#c895ff","#ff88d1","#9ac4ff","#ffae57","#ff91bc","#ffe461","#c8a0ff","#ffc8a0","#eebcff","#ff797e","#c9dcff","#af8cff","#ff6962","#8587ff","#f7b3ff","#ffa4ab","#e49252","#ffe38b","#a988eb","#ff786e","#dd9dff","#a3a2ff","#da7182","#fff39a","#fa8f47","#f297ed"],po=Object.fromEntries(Object.keys(xt).map((s,e)=>[s,fo[e]])),jt=s=>po[s]??{Mixed:"#b4b5c3","Brows knit":"#ff987b",Wink:"#ff70aa","Eyes closed":"#b2afee","Brows up":"#ff6272","Rounded lips":"#c69bff","Lips pressed":"#f1ab5e","Eyes narrow":"#5595ff","Parted lips":"#f69b7f","Mouth open":"#a4b9ff","Eyes wide":"#9e83ff"}[s]??"#8f98a9";var j="#f5f3eb",K="#acb6c7",Ue="#7caeff",Fe="#f9d360",We="#ff7169",Bi="#c1a3ff",it="#f2d3a0",vt="#343b47",st=s=>[Ue,Fe,We,Bi,"#ff99bf","#a0cf93"][(s-1)%6]||it,Z=(s,e=1)=>Number.isFinite(s)?s.toFixed(e):"—",yt=s=>Number.isFinite(s)?Z(s,0)+"%":"—",Xe=s=>Number.isFinite(s)?Math.round(s)+"°":"—",Oe=(s,e=1)=>{let t=Math.floor(Math.max(0,s||0)*10**e+1e-5)/10**e;return String(Math.floor(t/60)).padStart(2,"0")+":"+(t%60).toFixed(e).padStart(e+3-(e===0?1:0),"0")};function B(s,e,t,n,i,r=j,a=500,o="left",c=1e3,l=!1){s.font=a+" "+i+"px "+(l?'Consolas, "SFMono-Regular",monospace':'"Segoe UI","PingFang SC","Microsoft Yahei",Arial,sans-serif'),s.textAlign=o,s.textBaseline="middle",s.fillStyle=r,s.fillText(e,t,n,Math.max(1,c))}function Ne(s,e,t,n,i,r,a){s.beginPath(),s.roundRect(e,t,n,i,r),s.fillStyle=a,s.fill()}function he(s,e,t,n=1){e.length&&(s.strokeStyle=t,s.lineWidth=n,s.beginPath(),e.forEach((i,r)=>r?s.lineTo(i[0],i[1]):s.moveTo(i[0],i[1])),s.stroke())}function De(s,e,t,n,i){s.fillStyle=i,s.beginPath(),s.arc(e,t,n,0,Math.PI*2),s.fill()}function rt(s,e,...t){let n=s.clientWidth,i=s.clientHeight;if(!n||!i)return;let r=Y(devicePixelRatio,1,2),a=Math.round(r*n),o=Math.round(r*i);(s.width!==a||s.height!==o)&&(s.width=a,s.height=o);let c=s.getContext("2d");c.setTransform(a/n,0,0,o/i,0,0),c.clearRect(0,0,n,i),c.save(),e(c,n,i,...t),c.restore()}var zi={x:0,y:0,follow:!0},mo=(s,e,t)=>(e[0]-s[0])*(t[1]-s[1])-(e[1]-s[1])*(t[0]-s[0]);function Mt(s,e,t,n,i,r=zi,a=!1,o=!1,c=!0){if(!n||((n===Ge||n.coarse&&n.points.length===468)&&(i=He),!i))return;let{points:l,cx:h,cy:u,measured:d,contour:f}=Ui(n,r,a),p=o?e/2:e*.55,m=t*.494,x=Math.max(...l.map(I=>I[1]))-Math.min(...l.map(I=>I[1])),g=Math.max(...l.map(I=>I[0]))-Math.min(...l.map(I=>I[0])),v=Math.min(e*(o?.99:.695)/Math.max(.65,g),t*(o?.98:.91)/Math.max(.87,x)),y=l.map(([I,R,A])=>[p+v*(I-h),m+v*(R-u),A*v]),T=n.hidden;if(!o&&c){s.save(),s.translate(p,m);let I=Math.min(e*.36,t*.46);s.lineWidth=1,s.strokeStyle="#333740";for(let R of[1,1.1])s.beginPath(),s.ellipse(0,0,I*R,I*R*.285,-.115,0,Math.PI*2),s.stroke();for(let R of[-1,1])for(let A of[-1,1]){let L=Math.min(e*.37,I*1.1),C=t*.43;he(s,[[R*(L-13),A*C],[R*L,A*C],[R*L,A*(C-13)]],"#53525a")}he(s,[[-e*.41,0],[e*.405,0]],"#30343b"),he(s,[[0,-t*.495],[0,t*.495]],"#30343b");for(let R=-8;R<=8;R++)for(let A of[-1,1])he(s,[[e*.417*A,t*R/20],[e*.417*A-A*(R%4?3:7),t*R/20]],"#4b4d52");s.restore()}let w=[],S=new Set,b=a?1:-1;for(let I of i.tris){let[R,A,L]=I,C=y[R],O=y[A],V=y[L],re=mo(C,O,V)*b;if(re<1e-4)continue;let oe=((O[1]-C[1])*(V[2]-C[2])-(V[1]-C[1])*(O[2]-C[2]))*b,ve=((O[2]-C[2])*(V[0]-C[0])-(V[2]-C[2])*(O[0]-C[0]))*b,me=Math.hypot(oe,ve,re),ke=Y((-.56*oe-.54*ve+.57*re)/me,0,1),Ze=T[R]||T[A]||T[L],Ee=C[2]+O[2]+V[2];w.push({a:C,b:O,d:V,lum:ke,z:Ee,dim:Ze}),S.add(R),S.add(A),S.add(L)}let N=Y(v/312,.7,1.65),P=o?.38:.68*N;s.lineJoin="round",w.sort((I,R)=>I.z-R.z);for(let{a:I,b:R,d:A,lum:L,z:C,dim:O}of w){s.beginPath(),s.moveTo(I[0],I[1]),s.lineTo(R[0],R[1]),s.lineTo(A[0],A[1]),s.closePath();let V=Math.round(L*52+Math.pow(L,18)*42);s.fillStyle=O?"rgb(33,36,44)":"rgb("+(26+V)+","+(26+V*.88)+","+(28+V*.69)+")",s.fill(),s.strokeStyle=O?"rgba(163,172,190,.52)":"rgba(255,217,156,"+(.29+L*.35)+")",s.lineWidth=P,s.stroke()}function z(I,R,A){s.beginPath();for(let[L,C]of I)if(!(!y[L]||!y[C]||T[L]||T[C])&&!(L<468&&!S.has(L)&&!S.has(C))){if(L>=468){let O=L<473?[33,133]:[263,362];if(!O.some(V=>S.has(V))||!o&&Math.abs(y[O[0]][0]-y[O[1]][0])<.04*v)continue}s.moveTo(y[L][0],y[L][1]),s.lineTo(y[C][0],y[C][1])}s.lineWidth=o?.7:A*N,s.strokeStyle=R,s.stroke()}if(z(i.oval,"#eed0a9",1.1),z(i.brows,"#ffe0a8",1.25),z(i.eyes,"#fff1d0",1.4),z(i.mouth,"#ffd29b",1.25),n.coarse&&r.follow&&d.length){let I=R=>[p+v*(R[0]-h),m+v*(R[1]-u)];for(let R=1;R<f.length;R++){let A=f[R-1],L=f[R];Math.abs(A[1]-L[1])>.04||he(s,[I(A),I(L)],it,o?1.05:2.4*N)}d.forEach((R,A)=>{let[L,C]=I(R);De(s,L,C,o?1.5:5*N,"#111927"),De(s,L,C,o?1:3.3*N,[Ue,Fe,We][A])})}if(!o)for(let I of S){let[R,A]=y[I];De(s,R,A,(T[I]?.76:1.01)*N,T[I]?"#8490a2":"#fff2cb")}}function Vi(s,e,t,n,i,r=16/9,a=!1){if(!n?.length)return;let o=n.flatMap(x=>x.h),c=o.map(x=>x[0]*r),l=o.map(x=>x[1]),h=Math.min(...c),u=Math.min(...l),d=Math.max(...c),f=Math.max(...l),p=Math.min(e*.88/Math.max(.001,d-h),t*.87/Math.max(.001,f-u)),m=x=>[e*.5+(i?-1:1)*p*(x[0]*r-(h+d)/2),t*.5+p*(x[1]-(u+f)/2)];s.save(),s.beginPath(),s.rect(0,0,e,t),s.clip(),s.lineCap="round",s.lineJoin="round";for(let[x,g]of n.entries()){let v=g.h.map(m),y=Y(g.s*p*.15,a?1:2,a?4:10),T=x?Fe:Ue,w=g.trail.map(b=>m(b.p));w.slice(1).forEach((b,N)=>{s.globalAlpha=.1+.77*(N+1)/w.length,he(s,[w[N],b],T,1.9)}),s.globalAlpha=1,he(s,[0,1,2,5,9,13,17,0].map(b=>v[b]),T,y*.5),s.fillStyle=T+"78",s.fill();for(let b of[1,5,9,13,17]){let N=v.slice(b,b+4);he(s,N,T,y*1.4),he(s,N,"#272e3b",y*.83)}v.forEach(([b,N],P)=>De(s,b,N,P===0?y*.59:P%4?.21*y:.36*y,P%4?j:T))}s.restore()}function bt(s,e,t,n,i,r,a,o){if(o)n.seen?.length&&Vi(s,e,t,n.seen,r,a,!0);else if(Mt(s,e,t,n.model,i,zi,r,!0,!1),Number.isFinite(n.x)&&Number.isFinite(n.y)){let c=e*.35,l=t*.26,h=1,u=t-l-1;Ne(s,h,u,c,l,2,"#131720"),s.strokeStyle="#97a2b4",s.lineWidth=.7,s.strokeRect(h,u,c,l),De(s,h+(r?1-n.x:n.x)*c,u+n.y*l,2.5,st(n.id))}}function Hi(s,e,t,n,i,r,a,o,c,l,h){s.save(),s.beginPath(),s.rect(n-2,i-2,e+4,t+4),s.clip();let u=r.filter(f=>f.t>a-6.25&&f.t<=a+.03);s.lineCap="round",s.lineJoin="round";let d=null;for(let f of u){let p=o(f);if(!Number.isFinite(p)){d=null;continue}let m=n+e*(1-(a-f.t)/6),x=i+t*(1-Y((p-c)/(l-c),0,1));d&&f.t-d[2]<.31?he(s,[d,[m,x]],h,1.8):De(s,m,x,1.6,h),d=[m,x,f.t]}d&&a-d[2]<.34&&De(s,d[0],d[1],2.7,h),s.restore()}function go(s,e,t,n,i){for(let r=0;r<7;r++)he(s,[[e+r*n/6,t],[e+r*n/6,t+i]],"#2d333c");for(let r=0;r<3;r++)he(s,[[e,t+r*i*.5],[e+n,t+r*i*.5]],vt)}function Qt(s,e,t,n){let i=n.selected,r=i?.history,a=e*.305,o=Y(t/176,.8,1.2),c=i?.label??(i?.visible?"View limited":"No live reading");B(s,M(c),15,18*o,18*o,i?.label?jt(i.label):K,620,"left",e*.69),B(s,i?.label?Z(r.current.duration)+" s":"—",e-15,18*o,16*o,j,600,"right",e*.25,!0);let l=a*.5+4,h=78*o,u=Math.min(34*o,(a-21)/2);s.lineWidth=7*o,s.strokeStyle=vt,s.beginPath(),s.arc(l,h,u,0,Math.PI*2),s.stroke();let d=-Math.PI/2;for(let T of r?.share??[]){let w=d+T.percent*.02*Math.PI;s.strokeStyle=jt(T.label),s.beginPath(),s.arc(l,h,u,d,w),s.stroke(),d=w}let f=r?.share.find(T=>T.label===i?.label);B(s,yt(f?.percent),l,h-5*o,14*o,j,650,"center",u*1.65),B(s,M("Time share"),l,h+10*o,10.5*o,K,450,"center",u*1.7);let p=a+12,m=e-p-15;B(s,M("Movement strength"),p,43*o,11.5*o,K,500,"left",m-45),B(s,"−6 s",e-14,43*o,11*o,K,500,"right",43,!0),go(s,p,56*o,m,52*o);let x=i?.goal?.items?.slice(0,3)??[{key:"smile",label:"Smile"},{key:"lift",label:"Brows"},{key:"open",label:"Opening"}];x.forEach(({key:T,label:w},S)=>{let b=[Fe,We,Ue][S];Hi(s,m,52*o,p,56*o,i?.recent??[],n.sampleTime??n.t,P=>P.signals?.[T],0,1,b);let N=p+S*m/x.length;De(s,N+2,122*o,3,b),B(s,M(w),N+10,122*o,11*o,j,500,"left",m/x.length-12)}),B(s,Z(r?.tracked)+" s",l,130*o,11.5*o,j,550,"center",a-8);let g=r?.recent??[],v=Math.max(0,(n.sampleTime??n.t)-10),y=e-32;Ne(s,16,145*o,y,6*o,2,vt);for(let T of g){if(!T.label||T.end<v)continue;let w=16+y*(Math.max(T.start,v)-v)/Math.max(1,n.t-v),S=16+y*(T.end-v)/Math.max(1,n.t-v);S>w&&Ne(s,w,145*o,S-w,6*o,1,jt(T.label))}B(s,M("Tracked")+" "+Z(r?.tracked)+" s",16,166*o,12*o,K,500,"left",e/2-18),B(s,M("Missing")+" "+Z(r?.missing)+" s",e-16,166*o,12*o,K,500,"right",e/2-18)}function en(s,e,t,n,i){let r=n.selected,a=r?.g,o=Y(t/176,.8,1.2),c=a?.label||a?.issue||(r?.seen?.length?"Hand in view":"No hand in view");B(s,M(c),15,18*o,18*o,a?.n?it:K,620,"left",e*.72);let l=a?.shapeSince;B(s,l!=null?Z((n.sampleTime??n.t)-l)+" s":"—",e-15,18*o,15*o,j,600,"right",e*.22,!0);let h=n.size[0]/n.size[1];if(s.save(),s.translate(7,36*o),Vi(s,e*.47,126*o,r?.seen,i,h),!r?.seen?.length){for(let f of[1,2,3])s.strokeStyle="#323a48",s.lineWidth=1,s.beginPath(),s.arc(e*.22,60*o,o*15*f,0,Math.PI*2),s.stroke();B(s,"—",e*.22,60*o,20,K,500,"center")}s.restore();let u=a?.n===2;[[M("Spread"),a?.opening??a?.hands?.[0]?.opening,"×",Fe],[M(u?"Spacing":"Sweep"),u?a?.span:a?.sweep,"×",Ue],[M("Tip gap"),a?.gapPx," px",We]].forEach(([f,p,m,x],g)=>{let v=(55+39*g)*o;B(s,f,e*.505,v,12.5*o,K,500,"left",e*.25),B(s,Number.isFinite(p)?Z(p,g===2?0:1)+m:"—",e-15,v,14.5*o,j,600,"right",e*.24-8,!0);let y=e*.495-15;Ne(s,e*.505,v+13*o,y,3,1,vt),p>0&&Ne(s,e*.505,v+13*o,y*Math.min(p/[3,3,20][g],1),3,1,x)})}function tn(s,e,t,n){let{current:i,count:r}=n.voice,a=Y(t/176,.8,1.2),o=[["Power","db",i?.db," dBFS",-60,0,Ue],["Pitch","hz",i?.hz," Hz",70,425,We],["Pace","rate",i?.rate," "+M("peaks/s"),0,6,Fe],["Pauses","gap",r,"",0,1.3,Bi]],c=Math.min(76,e*.23),l=e-Math.min(e*.32,99);o.forEach(([h,u,d,f,p,m,x],g)=>{let v=(23+43*g)*a;B(s,M(h),15,v,13*a,j,550,"left",c-19),he(s,[[c,v+11*a],[l,v+11*a]],vt),Hi(s,l-c,26*a,c,v-13*a,n.audio,n.t,y=>y[u],p,m,x),B(s,Number.isFinite(d)?Z(d,u==="rate"?1:0)+f:"—",e-15,v,13*a,x,630,"right",e-l-19,!0)})}var at=s=>s?.coarse&&!s.covered&&!s.cropped?(s.dir<0?"←":"→")+s.range.join("–")+"°":Xe(s?.yaw);function nn(s){return[["Turn",s?.yaw],["Nod",s?.pitch],["Tilt",s?.roll]]}function sn(s,e=!1){if(e)return M("Reference model · rotate to inspect");let t=s?.model;return t?t.coarse?(t.covered||t.cropped?M("View limited"):M(t.contour.length?"Side contour":"Three anchors"))+" · "+M(t.anchorSource==="tracked"?"Previous shape":"Reference shape"):[M("478 face landmarks"),t.scale+" px",t.small?M("Step closer for details"):t.hidden.some(Boolean)?M("Dim points estimated"):null].filter(Boolean).join(" · "):M("No face in view")}function rn(s){let e=s.selected?.goal;if(e)return M(e.name)+" · "+(e.missing?M("Front view needed"):e.hit+"/"+e.items.length+" · "+M(e.items.find(n=>!n.met)?.label||"Match"));let t=s.selected?.history?.share??[];return t.length?t.slice(0,2).map(n=>M(n.label)+" "+yt(n.percent)).join("   ·   "):M("Turn sideways slowly after facing front.")}function an(s){return s.ambiguous&&!s.selected?.g?.n?M("Other hands unassigned"):M(s.selected?.g?.advice||"Keep the full gesture in view")}function on(s){let e=s.voice;return e.on?e.total==null?M("No sound"):M("Pauses")+" "+Z(e.total,2)+" s · "+yt(e.percent)+(e.ongoing?" · "+Z(e.ongoing)+" s":""):M("Choose microphone before starting")}function ln(s){let e=s?.faceDetail;return[["Lip gap",e?.lip],["Near eye",e?.eye],["Nose width",e?.alar],["Left cheek",e?.cheekA],["Right cheek",e?.cheekB],["Ear tilt",e?.ears]]}var cn=(s,e,t,n,i,r)=>{s.save(),s.translate(e,t),s.beginPath(),s.rect(0,0,n,i),s.clip(),r(),s.restore()},hn=(s,e,t,n,i)=>Ne(s,e,t,n,i,17,"#191c22");function Gi(s,e,t,n,i,r){let a=s.getContext("2d",{alpha:!1}),o=s.width/1920;a.setTransform(o,0,0,o,0,0),a.fillStyle="#0c0e12",a.fillRect(0,0,1920,1080),B(a,"Speaker Lens",30,34,26,j,650),B(a,"S P E A K K A I",210,35,13,it,620),B(a,M("Speakers")+"   "+t.count,970,34,18,K,550,"center"),B(a,Oe(t.t,1),1886,35,24,j,650,"right",230,!0);let c=1038,l=584,h=28,u=66;if(hn(a,h,u,c,l),e){let x=e.videoWidth||e.width,g=e.videoHeight||e.height;if(x&&g){a.save(),a.translate(h+c/2,u+l/2),a.scale(r?-1:1,1);let v=Math.min(c/x,l/g);a.drawImage(e,-x*v/2,-g*v/2,x*v,g*v),a.restore()}}let d=t.selected;hn(a,1082,66,810,584),B(a,M("Face in 3D")+(d?"    /    "+M("Speaker")+" "+d.id:""),1108,101,22,j,640),B(a,d?.model?M(d.model.reason):M("No face in view"),1866,101,19,it,550,"right"),cn(a,1184,122,608,438,()=>Mt(a,608,438,d?.model,n,i,r)),nn(d?.model).forEach(([x,g],v)=>{B(a,M(x),1119,209+v*105,18,K),B(a,v===0?at(d?.model):Xe(g),1118,246+v*105,35,[Ue,Fe,We][v],640,"left",110,!0)}),ln(d).forEach(([x,g],v)=>{B(a,M(x),1863,170+v*61,16,K,500,"right",132),B(a,g==null?"—":Z(g)+(v===5?"°":"%"),1863,195+v*61,20,j,620,"right",125,!0)}),B(a,sn(d),1488,598,19,K,550,"center",770),B(a,M("View")+"  /  "+(i.follow?M("Follow"):Xe(i.x)),1488,627,15,K,550,"center");let f=r?t.shown.slice().reverse():t.shown;f.length||B(a,M("No face in view"),965,704,18,K,500,"center");let p=1878/Math.max(1,f.length)-14;for(let[x,g]of f.entries()){let v=28+(p+14)*x;hn(a,v,665,p,75),g.id===d?.id&&Ne(a,v+2,679,4,48,2,st(g.id)),cn(a,v+13,670,70,65,()=>bt(a,70,65,g,n,r,t.size[0]/t.size[1],!1)),B(a,M("Speaker")+" "+g.id+"    "+at(g.model),v+94,688,19,st(g.id),650,"left",p-190),B(a,M(g.label||g.model.reason)+"   /   "+M(g.g?.label||(g.seen?.length?"Hand in view":"No hand in view")),v+94,717,18,j,530,"left",p-190),cn(a,v+p-94,670,81,64,()=>bt(a,81,64,g,n,r,t.size[0]/t.size[1],!0))}[["Expression",Qt,rn(t),d?.goal?M(d.goal.name):d?M("Speaker")+" "+d.id:""],["Gestures",en,an(t),d?.moves?.length?d.moves.slice(-2).map(x=>M(x.label)+" "+Z(x.duration)+" s").join("   ·   "):""],["Voice",tn,on(t),t.voice.on?M(t.peak>1?"Shared audio":"One voice track"):M("Mic off")]].forEach(([x,g,v,y],T)=>{let w=28+626*T;hn(a,w,756,612,300),B(a,M(x),w+23,786,23,j,650),B(a,y,w+589,786,16,K,550,"right",390),cn(a,w+4,802,604,214,()=>{a.scale(1.28,1.22),g(a,604/1.28,175,t,r)}),B(a,v,w+23,1033,17,j,530,"left",567)})}function un(s,e){let t=URL.createObjectURL(s),n=document.createElement("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e4)}var lt=()=>new Date().toISOString().slice(0,19).replaceAll(":","-");function ot(){return!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream?"":["video/mp4;codecs=avc1.640033,mp4a.40.2","video/mp4;codecs=avc1.4D4033,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(s=>MediaRecorder.isTypeSupported(s))||""}function Wi(s,e,t,n){let i=s.captureStream(30);e&&i.addTrack(e.clone());let r=()=>i.getTracks().forEach(d=>d.stop()),a,o=[],c=0,l=!1,h=!1;try{let d=ot();e||(d=d.split(",")[0]),a=new MediaRecorder(i,{mimeType:d,videoBitsPerSecond:s.width===3840?22e6:83e5,audioBitsPerSecond:16e4})}catch(d){throw r(),d}let u=()=>{if(h)return;h=!0,r();let d=a.mimeType||ot(),f=c?new Blob(o,{type:d}):null;o=[],t({blob:f,error:l||!f,audio:!!e,ext:d.startsWith("video/mp4")?"mp4":"webm",w:s.width,h:s.height})};a.ondataavailable=d=>{!d.data?.size||h||(o.push(d.data),c+=d.data.size,c>410*1024*1024&&a.state==="recording"&&n())},a.onerror=()=>{l=!0,setTimeout(u,350)},a.onstop=u;try{a.start(1e3)}catch(d){throw r(),d}return{stop:()=>{a.state!=="inactive"&&a.stop()},stream:i}}var Xi=s=>[s.x,s.y,s.z],_o=s=>{if(!s)return null;let{points:e,view:t,front:n,template:i,priorPoints:r,hidden:a,measured:o,contour:c,...l}=s,h=new Float32Array(e.length*3);for(let u=0;u<e.length;u++)e[u].toArray(h,u*3);return{...l,xyz:h,view:t.toArray(),hidden:Uint8Array.from(a),measured:o?.map(Xi),contour:c?.map(Xi)}};function xo(s,e,t){let{selected:n,shown:i,voice:r,practice:a,peak:o,origin:c,size:l}=s;return{t:s.sampleTime,origin:c,size:l,peak:o,practice:a,mirror:t,zh:Ae,angle:{...e},selected:n?.id,voice:r,ambiguous:s.ambiguous,people:i.map(h=>({id:h.id,x:h.x,y:h.y,label:h.label,seen:h.seen,g:h.g,history:h.history,goal:h.goal,row:h.row,moves:h.moves,faceDetail:h.faceDetail,model:_o(h.model)}))}}var dn=class{constructor(e){Object.assign(this,e),this.frames=[],this.moments=[],this.chunks=[],this.bytes=0,this.size=0,this.native=null}start(e,t,n,i){if(this.callback=n,this.full=i,this.file)return;let r=ot();t||(r=r.split(",")[0]);let a=new MediaStream([...e.getVideoTracks(),...t?e.getAudioTracks():[]].map(c=>c.clone()));this.native=a;let o;try{o=this.recorder=new MediaRecorder(a,{mimeType:r,videoBitsPerSecond:67e5,audioBitsPerSecond:16e4}),o.ondataavailable=c=>{c.data.size&&(this.chunks.push(c.data),this.size+=c.data.size,this.size>385*1024*1024&&!this.ended&&i())},o.onstop=()=>{this.release();let c=o.mimeType||r,l=this.size?new Blob(this.chunks,{type:c}):null;this.chunks=[],this.file=l,this.extension=c.startsWith("video/mp4")?"mp4":"webm",this.ended||i(),n(this)},o.onerror=()=>{this.ended||i()},o.start(1e3)}catch(c){throw this.release(),c}}add(e,t,n){if(this.ended)return;let i=xo(e,t,n);this.frames.push(i),this.bytes+=650+i.people.reduce((r,a)=>r+6500+(a.model?.xyz.byteLength??0)+a.seen.length*1200,0),(this.bytes>110*1024*1024||e.t>900)&&this.full()}release(){this.native?.getTracks().forEach(e=>e.stop()),this.native=null}stop(e,t){this.ended||(this.ended=!0,this.duration=e,this.sound=t.export(e),this.recorder?this.recorder.state!=="inactive"&&this.recorder.stop():queueMicrotask(()=>this.callback(this)))}payload(){return{file:this.file,offset:this.offset,frames:this.frames,top:this.top,sound:this.sound,width:this.width,duration:this.duration}}};function qi(s,e,t){let n=new Worker("./encode.js"),i=!1,r=(a,o)=>{i||(i=!0,n.terminate(),t(a,o))};n.onerror=()=>r(null,"encode"),n.onmessage=({data:a})=>{a.type==="progress"?e(a.percent):a.type==="done"?r(a.movie):a.type==="failed"&&r(null,a.reason)};try{n.postMessage(s.payload())}catch{queueMicrotask(()=>r(null,"init"))}return()=>r(null,"cancel")}var Te=Number.isFinite,St=s=>Array.isArray(s)&&s.length>=2&&Te(s[0])&&Te(s[1])&&s[0]>.025&&s[0]<.975&&s[1]>.025&&s[1]<.975,wt=(s,e=2)=>Te(s)?+s.toFixed(e):null,qe=(s,e,t)=>s>=e&&s<=t,Kn=(s,e)=>Te(s.blend?.[e])?s.blend[e]:null,ct=s=>({reason:s,lipGap:null,press:null,pucker:null,alar:null,left:null,right:null,earTilt:null,earStatus:s}),Yi=[{key:"lipGap",title:"Lips",unit:"%",name:"Lip opening",scale:[0,37],ink:"#be2422",line:"#ff555c",points:[13,14,61,291]},{key:"alar",title:"Nostril area",unit:"%",name:"Nose width",scale:[27,50],ink:"#164fcf",line:"#5195ff",points:[98,327]},{key:"left",title:"Cheeks",unit:"%",name:"Eye to cheek",scale:[17,56],ink:"#7532ad",line:"#c594ff",points:[50,101,205,280,330,425]},{key:"earTilt",title:"Ears",unit:"°",name:"Ear line tilt",scale:[-30,30],ink:"#795500",line:"#ffdf28",points:[]}];function vo(s,e){if(!s?.length)return()=>!1;let t=i=>[i[0]*e,i[1]],n=s.filter(i=>i?.length===21).map(i=>i.map(t));return i=>{let[r,a]=t(i);for(let o of n){let c=Math.max(Math.hypot(o[5][0]-o[17][0],o[5][1]-o[17][1]),Math.hypot(o[0][0]-o[9][0],o[0][1]-o[9][1])*.78),l=(h,u,d)=>{let f=u[0]-h[0],p=u[1]-h[1],m=Math.max(0,Math.min(1,((r-h[0])*f+(a-h[1])*p)/(f*f+p*p+1e-9)));return Math.hypot(r-h[0]-f*m,a-h[1]-p*m)<d*c};if(l(o[0],o[9],.46)||l(o[5],o[17],.24))return!0;for(let h=1;h<21;h++)if(l(o[h%4===1?0:h-1],o[h],h%4===1?.22:.17))return!0}return!1}}function jn(s,e){let t=s?.mesh;if(s?.people!==1||t?.length!==478||!(e>0))return ct(s?.people>1?"multiple":"absent");if(![33,263,168,2,1].every(S=>St(t[S])))return ct("cropped");let n=(t[263][0]-t[33][0])*e,i=t[263][1]-t[33][1],r=Math.hypot(n,i),a=(S,b)=>((b[0]-S[0])*e*n+(b[1]-S[1])*i)/(r*r),o=(S,b)=>((b[1]-S[1])*n-(b[0]-S[0])*e*i)/(r*r),c=(S,b)=>Math.hypot((b[0]-S[0])*e,b[1]-S[1])/r,l=s.detailHeight===1080?32/1080:.044;if(r<l||n<r*.7||!Te(r))return ct("scale");let h=vo(s.hands,e),u=Math.abs(t[263][2]-t[33][2])*e/r,d=o(t[168],t[2]),f=!Te(u)||u>.26||Math.abs(s.face?.turn??1)>.32||!qe(d,.26,.74)||!qe(a(t[33],t[1]),.25,.75),p=s.covered??[];if(p.includes("eyes")||[33,263,168].some(S=>h(t[S])))return ct("overlap");if(f)return ct("turned");let m=ct(null),x=S=>S.every(b=>St(t[b])&&!h(t[b]));if(!p.includes("mouth")&&x(Yi[0].points)){m.lipGap=wt(100*c(t[13],t[14]));let S=Kn(s,"mouthPressLeft"),b=Kn(s,"mouthPressRight");m.press=Te(S)&&Te(b)?wt((S+b)/2,4):null,m.pucker=Kn(s,"mouthPucker")}if(!p.includes("nose")&&x(Yi[1].points)){let S=c(t[98],t[327]);qe(S,.19,.65)&&(m.alar=wt(100*S))}let g=(S,b)=>{if(!x(b))return null;let N=b.reduce((P,z)=>P+o(t[S],t[z]),0)/b.length;return qe(N,.08,.75)?wt(100*N):null};m.left=g(263,[280,330,425]),m.right=g(33,[50,101,205]);let v=s.pose?.[8],y=s.pose?.[7],T=s.pose?.[0],w=s.earConfidence;return m.earStatus="untracked",St(v)&&St(y)&&St(T)&&w?.length===2&&w.every(S=>Te(S)&&S>=.8)&&(m.earStatus="alignment",h(v)||h(y)?m.earStatus="overlap":c(T,t[1])<.38&&qe(a(v,y),1.05,2.4)&&qe(a(v,t[33]),-.08,.67)&&qe(a(t[263],y),-.08,.67)&&Math.abs(o(t[33],v))<.56&&Math.abs(o(t[263],y))<.56&&Math.abs(o(v,y))<.34&&u<.215&&Math.abs(s.face.turn)<.26&&(m.earStatus="tracked",m.earTilt=wt(Math.atan2(y[1]-v[1],(y[0]-v[0])*e)*180/Math.PI),m.earConfidence=w)),m}var yo=Number.isFinite,Mo=s=>Math.max(0,Math.min(1,s));var bo=s=>+s.toFixed(4);function So(s,e){let t=new Set;if(!s.mesh||!s.hands.length)return[];let n=a=>[a[0]*e,a[1]],i=(a,o)=>Math.hypot(a[0]-o[0],a[1]-o[1]),r={eyes:[33,133,159,145,263,362,386,374,468,473],brows:[105,334,70,300,107,336],mouth:[61,291,13,14,0,17,37,267,84,314],nose:[1,4,98,327]};for(let a of s.hands){let o=a.map(n),c=Math.max(i(o[5],o[17]),i(o[0],o[9])*.78),l=(h,u,d,f)=>{let p=d[0]-u[0],m=d[1]-u[1],x=Mo(((h[0]-u[0])*p+(h[1]-u[1])*m)/(p*p+m*m+1e-9));return i(h,[u[0]+x*p,u[1]+x*m])<=f};for(let[h,u]of Object.entries(r))for(let d of u){let f=n(s.mesh[d]),p=l(f,o[0],o[9],c*.43)||l(f,o[5],o[17],c*.22);for(let m=1;m<21&&!p;m++)p=l(f,o[m%4===1?0:m-1],o[m],c*(m%4===1?.2:.145));if(p){t.add(h);break}}}return[...t]}function fn(s,e){let t=s.mesh,n=Array(7).fill(null),i=o=>[o[0]*e,o[1]],r=(o,c)=>Math.hypot(o[0]-c[0],o[1]-c[1]);if(t?.length===478&&Math.abs(s.face.turn)<.58){let o=t.map(i),c=o[33],l=o[263],h=r(c,l);if(h>.033){let u=(p,m)=>((o[p][1]-o[m][1])*(l[0]-c[0])-(o[p][0]-o[m][0])*(l[1]-c[1]))/(h*h),d=u(33,105),f=u(263,334);n[0]=(d+f)/2,n[1]=(u(145,159)+u(374,386))/2,n[2]=Math.abs(u(14,13)),n[3]=(u(13,61)+u(14,291))/2,n[4]=r(o[61],o[291])/h,n[5]=Math.abs(d-f)}}s.covered=So(s,e),s.covered.includes("mouth")&&(n[2]=n[3]=n[4]=null),s.covered.includes("eyes")&&(n[1]=null),s.covered.includes("brows")&&(n[0]=n[5]=null);let a=s.hands.filter(o=>[0,4,5,17,20].every(c=>o[c].slice(0,2).every(l=>l>.015&&l<.985)));if(a.length===1){let o=a[0].map(i),c=r(o[5],o[17]);c>.025&&(n[6]=r(o[4],o[20])/c)}return n.map(o=>yo(o)?bo(o):null)}var Qn=s=>[...s].sort((e,t)=>e-t)[s.length>>1],wo=[["Brow dip","Brow lift"],["Eyes narrow","Eyes widen"],["Mouth closes","Mouth opens"],["Corners lower","Corners lift"],["Lips narrow","Lips widen"],["Brows even out","Uneven brows"]],Zi=[.03,.024,.055,.026,.045,.028],ht=class{constructor(){this.reset(),this.last=[]}reset(){this.channel=Zi.map(()=>({buf:[],event:null}))}add(e,t){let n=[];if(!e.mesh||e.people!==1||e.covered?.length||!Number.isFinite(e.face?.turn)||Math.abs(e.face.turn)>.38)return this.reset(),n;for(let[i,r]of this.channel.entries()){let a=e.raw[i],o=r.buf,c=o.at(-1);if(!Number.isFinite(a)||c&&(t<=c.t||t-c.t>.15||c.segment!==e.segment||Math.abs(c.turn-e.face.turn)>.07)){r.buf=[],r.event=null;continue}for(;o.length&&o[0].t<t-.5;)o.shift();let l={v:a,t,turn:e.face.turn,segment:e.segment};if(!r.event&&o.length>=4&&t-o[0].t>=.23){let u=Qn(o.map(p=>p.v)),d=Qn(o.map(p=>Math.abs(p.v-u))),f=Math.max(Zi[i],4*d);Math.abs(a-u)>=f&&(r.event={start:t,turn:Qn(o.map(p=>p.turn)),base:u,limit:f,sign:Math.sign(a-u),peak:l,n:0})}let h=r.event;if(h){let u=t-h.start,d=(a-h.base)*h.sign;if(u>.5||Math.abs(e.face.turn-h.turn)>.095||d<-.5*h.limit)r.event=null,r.buf=[];else if(d>.54*h.limit)h.n++,d>Math.abs(h.peak.v-h.base)&&(h.peak=l);else{if(h.n>=3&&u>=.08&&Math.abs(d)<=.5*h.limit&&(this.last[i]??-2)<h.start){let f=i===1&&h.sign<0&&h.peak.v<.045?"Lids narrow":wo[i][+(h.sign>0)];n.push({label:f,start:h.start,peak:h.peak.t,end:t,duration:+u.toFixed(3),segment:e.segment,samples:h.n,baseline:h.base,extreme:h.peak.v,channel:i,unit:"outer eye spans",caution:i===1?"Check blink and glasses":i>=2&&i<=4?"Check articulation":"Check head motion"}),this.last[i]=t}r.event=null,r.buf=[]}}r.buf.push(l)}return n}};var ie=(s,e,t=1)=>Math.hypot((s[0]-e[0])*t,s[1]-e[1]),To=s=>[0,1].map(e=>[0,5,9,13,17].reduce((t,n)=>t+s[n][e]/5,0)),Eo=s=>s?.length===21&&s.every(e=>e?.slice(0,2).every(Number.isFinite)),Ao=(s,e)=>Math.max(.001,ie(s[0],s[9],e),ie(s[5],s[17],e));function Co(s,e){let t=[];for(let[n,i]of s.hands.entries()){if(!Eo(i)||s.people>=2)continue;let r=s.sides?.[n],a=Ao(i,e),o=r?.score>=.88?r.label:null,c={h:i,side:r,tag:o,s:a,p:To(i)},l=t.findIndex(h=>h.h.reduce((u,d,f)=>u+ie(d,i[f],e),0)/21<.2*Math.max(ie(i[0],i[9],e),ie(h.h[0],h.h[9],e)));if(l<0)t.push(c);else{let h=t[l];((r?.score??0)-(h.side?.score??0)||ie(i[0],i[9],e)-ie(h.h[0],h.h[9],e)||i[0][0]-h.h[0][0])>0&&(t[l]=c)}}return t.length>1&&t[0].tag===t[1].tag&&t.forEach(n=>n.tag=null),t.slice(0,2).sort((n,i)=>n.p[0]-i.p[0])}function Ro(s,e,t){let n=[];function i(r,a,o,c){if(r===e.length){n.push({pairs:o,cost:c});return}i(r+1,a,[...o,null],c+1.24);for(let l of s){if(a.includes(l))continue;let h=e[r],u=(l.s+h.s)/2;if(l.s/h.s<.48||l.s/h.s>2.1)continue;let d=ie(l.p,h.p,t)/u,f=[0,5,9,13,17].reduce((m,x)=>m+ie(l.h[x],h.h[x],t),0)/(5*u),p=d*.42+f*.58+(l.tag&&h.tag&&l.tag!==h.tag?.14:0);p<1.2&&i(r+1,[...a,l],[...o,l],c+p)}}return i(0,[],[],0),n.sort((r,a)=>r.cost-a.cost),n[0].pairs.map((r,a)=>n.some(o=>o.cost-n[0].cost<.075&&o.pairs[a]!==r)?null:r)}var ei=class{constructor(e=.3){this.previous=[],this.id=0,this.t=-1/0,this.maxGap=e}add(e,t){let n=e.t;(n<=this.t||n-this.t>this.maxGap||e.segment!==this.shot)&&(this.previous=[]);let i=Co(e,t),r=Ro(this.previous,i,t);for(let[a,o]of i.entries()){let c=r[a];o.id=c?.id??++this.id,o.start=c?.start??n,o.n=(c?.n??0)+1,o.run=o.tag?c?.tag===o.tag?c.run+1:1:0,o.label=o.run>=3?o.tag:null,o.trail=[...c?.trail??[],{p:o.p,t:n}].filter(l=>l.t>=n-.85)}return this.previous=i,this.t=n,this.shot=e.segment,i.filter(a=>a.n>=3&&n-a.start>=.059).sort((a,o)=>a.id-o.id)}},ti=s=>s&&s[0]>.012&&s[0]<.988&&s[1]>.012&&s[1]<.988,Ye=s=>Number.isFinite(s)?+s.toFixed(3):null;function Io(s,e){let t=s.pose;if(!t||s.people!==1||![11,12,13,14,15,16,23,24].every(h=>ti(t[h])))return null;let[n,i,r,a]=[13,15,14,16].map(h=>t[h]),o=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),c=ie(t[11],t[12],e);if(c<.075)return null;let l=[(t[11][0]+t[12][0])/2,(t[11][1]+t[12][1])/2+.25*c];return o(n,i,r)*o(n,i,a)<0&&o(r,a,n)*o(r,a,i)<0?"Forearms overlap":Math.max(ie(i,l,e),ie(a,l,e))<.38*c?"Wrists near chest":"Arms apart"}function $i(s,e,t,n,i){let r=s.h,a=(g,v)=>ie(r[g],r[v],e),o=a(5,17),c=a(0,9),l=r.every(ti),h=i===1080?720/1080:1;if(!(l&&o>.024*h&&c>.028*h&&o/c>.33&&o/c<1.55))return{id:s.id,side:s.label,complete:l,label:null,issue:l?"Turn palm forward":"Near edge"};let d=[8,12,16,20].map(g=>a(g,g-3)>.88*(a(g,g-1)+a(g-1,g-2)+a(g-2,g-3))&&a(g,0)>a(g-2,0)*1.16&&a(g,g-3)>c*(g===20?.48:.55)),f=d.map(Number).join(""),p={1e3:"Index point",1100:"Two fingers",1110:"Three fingers",1111:"Open hand"}[f]||(f==="0000"&&[8,12,16,20].every(g=>a(0,g)<c*1.12)?"Curled fingers":"Hand raised"),m=s.trail,x=m.length>=2?ie(m.at(-1).p,m.at(-2).p,e)/(m.at(-1).t-m.at(-2).t):null;return{id:s.id,side:s.label,label:p,complete:l,opening:Ye(a(4,20)/o),fingers:d,heightPx:Ye((Math.max(...r.map(g=>g[1]))-Math.min(...r.map(g=>g[1])))*t),gapPx:f==="1100"?Ye(a(8,12)*t):null,speed:Ye(x/e),reach:n?Ye(ie(s.p,n.nose,e)/n.width):null}}function Po(s){return s.covered.length?"Keep the gesture beside your face":s.issue==="Near edge"?"Step back to include your fingertips":s.issue?s.issue:s.arms==="Forearms overlap"?"Compare crossed and open forearms":s.arms==="Wrists near chest"?"Try one beat farther from your chest":s.n?s.span!=null?s.span<1?"Frame the idea one face width apart":s.span<2?"Try a two-width frame":"Hold this wide frame through the word":s.gapPx!=null?s.readable?"Hold this spacing through the word":"Open the V a little wider":s.label==="Index point"?"Keep the index still for one beat":s.label==="Curled fingers"?"Compare this with an open hand":s.sweep!=null?s.sweep<.5?"Try half a face width":s.sweep<1?"Stretch to one face width":s.sweep<2?"Try a two-width sweep":"Hold the endpoint for one beat":"Keep the full gesture in view":"Lift one hand into view"}var ut=class{constructor({maxGap:e=.3,countInitialShapes:t=!1}={}){this.tracks=new ei(e),this.path=[],this.countInitialShapes=t}add(e,t,n=112){let i=this.tracks.add(e,t),r=(P,z)=>ie(P,z,t),a=e.mesh&&e.face&&Math.abs(e.face.turn)<.45&&[234,454].every(P=>ti(e.mesh[P]))?r(e.mesh[234],e.mesh[454]):0,o=a>.07?{width:a,nose:e.face.nose}:null,c=i.map(P=>$i(P,t,n,o,e.detailHeight)),[l,h]=i,u=i.length,d=c.find(P=>P.issue)?.issue??null,f=u===2&&!d,p=f?r(l.p,h.p):null,m=f&&o&&p>.1*a?Ye(p/a):null,x=u===1&&!d?c[0]:null,g=x?.label??null,v=null;if(f&&(g=p<.9*Math.max(l.s,h.s)?"Hands together":m!=null&&m>1&&c.every(z=>z.label==="Open hand")?"Open frame":"Two hands"),e.stageArms?.low&&g?g="Hands lowered":g==="Open frame"&&e.stageArms?.span!=null&&e.stageArms.span<1.1&&(g="Two hands"),(!x||!o||this.path.at(-1)?.id!==l?.id)&&(this.path=[]),x&&o){this.path.push({p:l.p,id:l.id,t:e.t,fw:a}),this.path=this.path.filter(z=>z.t>=e.t-.85);let P=this.path.map(z=>z.fw).sort((z,I)=>z-I);P.length>=3&&e.t-this.path[0].t>=.2&&P.at(-1)/P[0]<1.24&&(v=Ye(Math.max(...this.path.flatMap(z=>this.path.map(I=>r(z.p,I.p))))/P[P.length>>1]))}let y=g?i.map(P=>P.id).join("-")+" "+g:null,T=this.match,w=null;if(this.countInitialShapes){let P=this.tracks.previous.length===1?this.tracks.previous[0]:null,z=P?$i(P,t,n,o,e.detailHeight):null;if(z?.label){let I=P.id+" "+z.label;this.pending=this.pending?.key===I?{...this.pending,n:this.pending.n+1}:{key:I,n:1,start:e.t},y===I&&(w=this.pending)}else this.pending=null}y?this.match=w??(T?.key===y?{...T,n:T.n+1}:{key:y,n:1,start:e.t}):this.match=null;let S=this.match?.n>=3&&e.t-this.match.start>=.059,b=S?x?.gapPx??null:null;b===null?this.readable=void 0:(this.readable==null||b>9||b<7)&&(this.readable=b>=8);let N={n:u,label:S?g:null,shapeSince:S?this.match.start:null,issue:d,complete:!!u&&!d,hands:c,sweep:v,span:m,refHeight:n,gapPx:b,readable:this.readable??null,opening:x?.opening??null,reach:x?.reach??null,arms:e.stageArms?.low?"Hands lowered":Io(e,t),covered:[...e.covered??[]]};return e.people>1&&(N.issue="One speaker at a time"),N.advice=Po(N),{seen:i,g:N}}},Tt=class{constructor(e=.3){this.rows=[],this.maxGap=e}add(e,t){let n=t.label?t.hands.map(r=>r.id).join("-")+" "+t.label:null;if(this.active&&(n!==this.id||e-this.t>this.maxGap)&&(this.active.end=Math.min(e,this.t+this.maxGap),this.active=null),this.t=e,this.id=n,!n)return;this.active||(this.active={start:Math.max(t.shapeSince,this.rows.at(-1)?.end??0),end:e,label:t.label,side:t.n===1?t.hands[0].side:null,advice:t.advice,maxSweep:null,maxSpan:null,maxOpening:null,maxGapPx:null},this.rows.push(this.active));let i=this.active;i.end=e,i.advice=t.advice,i.last={t:e,opening:t.opening,gapPx:t.gapPx,span:t.span,sweep:t.sweep,reach:t.reach,covered:t.covered,arms:t.arms},t.gapPx!=null&&t.gapPx>(i.maxGapPx??-1)&&(i.peakGapTime=e),t.sweep!=null&&t.sweep>(i.maxSweep??-1)&&(i.peakSweepTime=e);for(let[r,a]of Object.entries({maxSweep:t.sweep,maxSpan:t.span,maxOpening:t.opening,maxGapPx:t.gapPx}))a!=null&&(i[r]=Math.max(i[r]??0,a))}recent(e,t=4){return this.rows.slice(-t).map(n=>{let i=n===this.active?Math.min(e,this.t+this.maxGap):n.end;return{...n,end:i,duration:i-n.start,ongoing:n===this.active&&e-this.t<=this.maxGap}})}};var J=s=>Number.isFinite(s)?Math.round(s*1e4)/1e4:null;function Lo(s,e=16e3){let t=s.length;if(t<e*.024)return{db:null,hz:null,periodicity:null};let n=0;for(let x of s)n+=x;n/=t;let i=new Float32Array(t),r=0;for(let x=0;x<t;x++){let g=s[x]-n;i[x]=g,r+=g*g}let a=J(10*Math.log10(Math.max(1e-10,r/t)));if(a<-57)return{db:a,hz:null,periodicity:0};let o=Math.max(2,Math.floor(e/820)),c=Math.min(Math.floor(t*.47),Math.ceil(e/60)),l=new Float32Array(c+2),h=[],u=0;for(let x=o-1;x<=c+1;x++){let g=0,v=0,y=0;for(let w=0;w<t-x;w++){let S=i[w],b=i[w+x];g+=S*b,v+=S*S,y+=b*b}let T=g/Math.sqrt(v*y+1e-15);l[x]=T,x>o&&l[x-1]>l[x-2]&&l[x-1]>=T&&l[x-1]>.62&&(h.push(x-1),u=Math.max(u,l[x-1]))}let d=h.find(x=>l[x]>=u*.98);if(!d)return{db:a,hz:null,periodicity:J(u)};let f=l[d-1]-2*l[d]+l[d+1],p=d+(f?(l[d-1]-l[d+1])/(2*f):0),m=e/p;return{db:a,hz:m>=70&&m<=425?J(m):null,periodicity:J(u)}}var ni=class{constructor(){this.reset()}reset(){this.points=[],this.first=null,this.last=-1,this.high=null,this.floor=-80}add(e){let{t,db:n,hz:i}=e;if(this.first==null&&(this.first=t),this.high&&this.high.db-n>=3){let r=this.high;r.t-this.last>=.15&&r.db-this.floor>=4&&r.hz&&r.db>=-47&&(this.last=r.t,r.beat=!0,this.points.push(r.t)),this.high=null,this.floor=n}for(this.floor=Math.min(n,this.floor),i&&n>=-47&&(!this.high||this.high.db<n)&&(this.high=e),this.high&&t-this.high.t>.4&&(this.high=null,this.floor=n);this.points.length&&this.points[0]<t-3;)this.points.shift();return t-this.first>=2.96&&this.points.length?J(this.points.length/3):null}},ii=["Unmarked","Deliberate","Hesitation","Breath"],Ji=s=>[...s].sort((e,t)=>e-t)[s.length>>1];function Do(s,e){let t=s.filter(a=>a.hz&&a.t<e&&a.t>=e-.47);if(t.length<4||t.at(-1).t-t[0].t<.14||t.at(-1).t<e-.19)return null;let n=Ji(t.slice(0,2).map(a=>a.hz)),i=Ji(t.slice(-2).map(a=>a.hz)),r=12*Math.log2(i/n);return Math.abs(r)>8?null:J(r)}var Et=class{constructor(e=!0){this.on=e,this.coverage=0,this.samples=[],this.pauses=[],this.pulse=new ni,this.since=null,this.first=null,this.total=0,this.breaks=0,this.resetContext()}resetContext(){this.speaking=!1,this.gap=null,this.resume=null,this.peak=-58,this.pulse.reset()}feed(e,t){if(!this.on||!Number.isFinite(e)||e<0||t.length!==640)return;if(e=J(e),this.end!=null&&e<this.end-.001){this.resetContext();return}this.end!=null&&e>this.end+.005&&(this.resetContext(),this.breaks++);let n={t:e,...Lo(t)};this.end=J(e+.04),this.coverage=J(this.coverage+.04),this.peak=Math.max(n.db,this.peak-.1);let i=Math.min(-32,Math.max(-54,this.peak-22));n.quiet=n.db<i,n.threshold=J(i),n.quiet&&(n.hz=null);let r=n.hz!=null;if(!n.quiet&&this.gap!==null&&e-this.gap<.3&&(this.gap=null,this.resume=null),n.quiet)this.speaking&&this.gap===null&&(this.gap=e),this.resume&&this.gap!==null&&e-this.resume.t>.075&&(this.gap=e),this.resume=null;else if((!this.speaking||this.gap!==null)&&(this.resume||(this.resume={t:e,n:0}),e-this.resume.t>.24&&!r&&(this.resume=null,this.gap=null,this.speaking=!1),r&&(e-this.resume.t>.28&&(this.resume={t:e,n:0}),++this.resume.n>=2))){let a=this.resume.t;if(this.gap!==null&&a-this.gap>=.3-1e-7){let o=this.samples.slice(-64),c=Do(o,this.gap),l=c==null?"Check phrase":c<=-1.8?"Falling pitch":c>=1.8?"Rising pitch":"Level pitch",h=J(a-this.gap),u={id:this.pauses.length+1,start:this.gap,end:a,duration:h,pitchShift:c,cue:l,tag:"Unmarked"};this.pauses.push(u),this.total=J(this.total+h)}this.speaking=!0,this.first??=a,this.since=a,this.gap=null,this.resume=null}return r&&this.speaking&&this.gap===null&&(this.lastVoiced=J(e+.04)),n.gap=this.gap===null?0:J((this.resume?.t??this.end)-this.gap),n.rate=this.pulse.add(n),this.samples.push(n),n}tag(e,t){if(!ii.includes(t)||!Number.isSafeInteger(e))return!1;let n=this.pauses.find(i=>i.id===e);return n?(n.tag=t,!0):!1}summary(e){let t=this.on&&e-this.end<.16?this.samples.at(-1)??null:null,n=this.pauses,i=!!this.coverage,r=i?J(Math.min(e,this.coverage)):0;return{on:this.on,current:t,count:i?n.length:null,total:i?this.total:null,percent:i&&r>0?J(this.total*100/r):null,coverage:r,missing:this.on?J(Math.max(0,e-r)):null,first:this.first,lastVoiced:this.lastVoiced??null,latest:n.at(-1)??null,ongoing:t?.gap>=.3?t.gap:null,phraseSec:this.speaking&&t&&this.gap===null?J(this.end-this.since):null}}export(e){let{current:t,latest:n,...i}=this.summary(e);return{...i,breaks:this.breaks,pauses:this.pauses.map(r=>({...r})),samples:this.samples.map(r=>({...r}))}}};var fm=new Map([["one first 1 1st 一 第一 第1",1],["two second 2 2nd 二 两 兩 第二 第2",2]].flatMap(([s,e])=>s.split(" ").map(t=>[t,e])));var si=.3;var Ki=s=>({...s,duration:s.end-s.start}),pn=class{constructor(e=.12){this.dwell=e,this.at=-1/0,this.runs=[],this.totals=new Map,this.latest=null}append(e,t,n,i){if(!(n>t))return;let r=this.runs.at(-1);r&&r.label===e&&r.shot===i?r.end=n:this.runs.push({label:e,start:t,end:n,shot:i}),e&&this.totals.set(e,(this.totals.get(e)||0)+n-t)}add(e,t,n=0){if(!(e>this.at&&Number.isFinite(e)&&e>=0))return!1;let i=this.latest;if(!i)this.append(null,0,e,n);else{let o=Math.min(e,i.t+si);this.advance(o,(...c)=>this.append(...c)),i.change&&o-i.t>.15&&(this.proposal=null),this.append(null,o,e,i.shot)}!t||!i?.label||i.shot!==n||e-i.t>si||i.label===t?this.proposal=null:this.proposal?.label!==t?this.proposal={label:t,t:e,n:1}:this.proposal.n++;let r=this.proposal&&e-this.proposal.t<this.dwell?i.label:t;r===t&&(this.proposal=null);let a=this.proposal?.n>=2?{label:t,t:this.proposal.t+this.dwell}:null;return this.latest={label:r,t:e,shot:n,change:a},this.at=e,!0}advance(e,t){let{t:n,label:i,shot:r,change:a}=this.latest,o=a&&e-n>.15?Math.min(a.t,e):e;t(i,n,o,r),a&&e>o&&t(null,o,e,r)}snapshot(e,t=5){e=Math.max(this.at,e,0);let n=this.runs.slice(-t).map(l=>({...l})),i=new Map(this.totals),r=(l,h,u,d)=>{let f=n.at(-1);f&&f.label===l&&f.shot===d?f.end=u:n.push({label:l,start:h,end:u,shot:d}),l&&u>h&&i.set(l,(i.get(l)||0)+u-h)};if(this.latest){let{t:l,label:h,shot:u}=this.latest,d=Math.min(e,l+si);this.advance(d,r),d<e&&r(null,d,e,u)}else e>0&&r(null,0,e,0);let a=[...i.values()].reduce((l,h)=>l+h,0),o=Array.from(i,([l,h])=>({label:l,seconds:h,percent:a?h/a*100:null})).sort((l,h)=>h.seconds-l.seconds),c=n.slice(-t).map(Ki);return{elapsed:e,tracked:a,missing:Math.max(0,e-a),share:o,recent:c,current:c.at(-1)??null}}export(e){let t=Math.max(0,e),{recent:n}=this.snapshot(t,1/0),i=n.filter(c=>c.start<t&&c.duration>0).map(c=>Ki({...c,end:Math.min(t,c.end)})),r=new Map;for(let c of i)c.label&&r.set(c.label,(r.get(c.label)??0)+c.duration);let a=[...r.values()].reduce((c,l)=>c+l,0),o=Array.from(r,([c,l])=>({label:c,seconds:l,percent:100*l/a})).sort((c,l)=>l.seconds-c.seconds);return{elapsed:t,tracked:a,missing:Math.max(0,t-a),share:o,intervals:i}}};var No=s=>{if(!s)return null;let{v:e}=s;return e.close>.7?"Eyes closed":e.wink>.64?"Wink":e.smile>.54&&e.lift>.62&&e.part>.62?"Delight":e.smile>.64&&e.open>.62?"Open smile":e.smile>.56&&e.narrow>.52?"Smile & squint":e.smile>.6&&e.sideways>.59?"Wry smile":e.smile>.46?"Smile":e.lift>.53&&e.wide>.54&&e.part>.53?"Surprise":e.knit>.62&&e.tight>.54&&e.narrow>.43?"Firm expression":e.knit>.58?"Brows knit":e.lift>.65?"Brows up":e.round>.72?"Rounded lips":e.press>.57&&e.shut>.68?"Lips pressed":e.open>.63?"Mouth open":e.narrow>.69?"Eyes narrow":e.wide>.58?"Eyes wide":e.part>.61?"Parted lips":"Neutral"};var At=(s,e,t)=>[s.x/e,s.y/t,s.z/e],Uo=s=>({n:s.n,label:s.label,hands:s.hands.map(e=>({label:e.label,opening:e.opening,reach:e.reach,gapPx:e.gapPx})),span:s.span,sweep:s.sweep,issue:s.issue,arms:s.arms});function Fo(s,e,t,n){let{w:i,h:r}=e,a=s.mesh,o=i/r,c=A=>A.map(L=>At(L,i,r)),l=s.hands.map(A=>c(A.points));if(s.profile){let A=Ni(s,t?.model,e),L={people:1,t:s.t,segment:s.segment,mesh:null,raw:Array(7).fill(null),hands:e.overflow?[]:l,covered:A.covered?["face"]:[],face:null,sides:s.hands.map(V=>V.side),detailHeight:r>=900?1080:720};s.pose&&(L.pose=s.pose.map(V=>V.v>=.55?At(V,i,r):null));let C=V=>[ne(V.x/i,4),ne(V.y/r,4)],O={lip:null,eye:null,alar:null,cheekA:null,cheekB:null,ears:null,profile:{direction:A.dir>0?"right":"left",range:A.range,shape:A.anchorSource,score:A.confidence,eyeNoseMouth:A.measured.length?s.profile.anchors.map(C):null,outline:A.contour.length?s.profile.contour.map(C):[]}};return{f:L,model:A,blend:null,actions:null,faceDetail:O}}let h=Object.fromEntries(Object.entries(s.blend).map(([A,L])=>[A,t?.blend&&s.t-t.t<.27?L*.68+(t.blend[A]??L)*.32:L])),u={people:1,segment:s.segment,t:s.t,mesh:c(a),blend:h,face:{nose:At(a[1],i,r),turn:0},detailHeight:r>=900?1080:720,hands:n,sides:s.hands.map(A=>A.side),motionOnly:!0},d=s.pose;d&&(u.pose=d.map(A=>A.v>=.55?At(A,i,r):null),u.earConfidence=[d[7].v,d[8].v]),fn(u,o);let f=Di({...s,covered:u.covered},t?.model,e);if(!f)return null;u.face.turn=Math.sin(f.yaw*Math.PI/180),u.raw=fn(u,o);let p=!f.cropped&&!f.weak,m=p&&!f.small&&!u.covered.includes("mouth")&&Math.abs(f.yaw)<54&&Math.abs(f.pitch)<36,x=Le(a[33],a[263]),g=x>0?x:null,v=p&&!f.small&&Math.abs(f.yaw)<29&&Math.abs(f.pitch)<32,y=v?jn(u,o):{},T=m&&g?ne(100*Le(a[13],a[14])/g,1):null,w=f.yaw>=0?[159,145,33,133]:[386,374,263,362],[S,b,N,P]=w,z=p&&!f.small&&!u.covered.includes("eyes")&&Math.abs(f.yaw)<62&&Math.abs(f.pitch)<35&&Le(a[N],a[P])>=7?ne(100*Le(a[S],a[b])/Le(a[N],a[P]),1):null,I={lip:T,eye:z,alar:y.alar??null,cheekA:y.left??null,cheekB:y.right??null,ears:y.earTilt??null},R=v?$n(u):null;return v||u.raw.fill(null),u.hands=e.overflow?[]:l,{f:u,model:f,blend:h,actions:R,faceDetail:I}}var ri=class{constructor(e){this.id=e,this.history=new pn(.14),this.last=null,this.log=new Tt(.46),this.gestures=new ut({maxGap:.46,countInitialShapes:!0}),this.brief=new ht,this.events=[],this.rows=[],this.n=0}missing(e){this.at===e||!this.last||this.gap||(this.history.add(e,null,this.segment),this.log.add(e,{label:null}),this.gestures=new ut({maxGap:.46,countInitialShapes:!0}),this.brief=new ht,this.gap=!0,this.last.model=null,this.last.blend=null,this.last.seen=[],this.last.g=null)}add(e,t,n){let i=e.t,r=Fo(e,t,this.last,n);if(!r)return this.missing(i);let{f:a,model:o,actions:c,faceDetail:l}=r,h=!c&&Math.abs(o.yaw)>=26&&Math.abs(o.yaw)<55,u=l.eye!=null&&l.eye<10?"Near eye closed":l.lip!=null&&l.lip>=15?"Mouth open":l.lip!=null&&l.lip>=6?"Parted lips":null,d=No(c)??(h&&!o.covered?u:null),{seen:f,g:p}=this.gestures.add(a,t.w/t.h);(o.coarse||Math.abs(o.yaw)>29||o.cropped||o.small)&&(p.reach=p.span=p.sweep=null,p.hands.forEach(x=>x.reach=null),p.label==="Open frame"&&(p.label="Two hands"),p.n&&!p.issue&&!p.covered.length&&(p.advice="Keep the full gesture in view")),this.log.add(i,p),this.history.add(i,d,a.segment),this.events.push(...this.brief.add(a,i)),this.at=i,this.segment=a.segment,this.n++,this.first??=i;let m={t:ne(i,3),x:ne(e.x/t.w,4),y:ne(e.y/t.h,4),px:o.scale,yaw:o.yaw,pitch:o.pitch,roll:o.roll,view:o.reason,method:e.method,reducedVisibility:o.hidden.filter(Boolean).length,frontReference:!!o.template,label:d,signals:c?.v??null,regions:l,hand:Uo(p)};this.rows.push(m),this.last={t:i,model:o,seen:f,g:p,actions:c,faceDetail:l,blend:r.blend,label:d,row:m,x:e.x/t.w,y:e.y/t.h,method:e.method,box:[e.w/t.w,e.h/t.h]},this.gap=!1,this.rows.length>7200&&(this.rows.splice(0,1200),this.trimmed=!0)}state(e,t){let n=!!this.last&&!this.gap&&e-this.at<=.36&&e>=this.at-.035,i=n?this.last:null,r=this.history.snapshot(e,5);return{id:this.id,history:r,visible:n,...i??{},label:n?r.current?.label??null:null,goal:Jn(i?.actions,t),moves:this.log.recent(e,4),events:this.events.slice(-4),recent:this.rows.slice(-114).filter(a=>a.t>=e-6.2&&a.t<=e+.01)}}export(e){return{track:this.id,first:this.first,last:this.at,samples:this.n,summary:this.history.export(e),gestures:this.log.recent(e,1/0),brief:this.events,seriesTrimmed:!!this.trimmed,series:this.rows}}},Ct=class{constructor(e=!1,t=0){this.origin=t,this.active=new Map,this.archive=[],this.voice=new Et(e),this.voicePauses=0,this.frames=0,this.ambiguous=0,this.detected=0,this.latency=[],this.at=-1,this.selected=null,this.blocked=0,this.live=[],this.peak=0}add(e){if(e.time<=this.at)return;this.at=e.time,this.frames++;let{time:t,w:n,h:i}=e;this.size=[n,i],this.latency.push(e.ms),this.latency.length>24&&this.latency.shift(),this.ambiguous+=e.unassigned,this.blocked=e.unassigned,this.over=e.overflow;let r=[...e.occluders,...e.people.flatMap(o=>o.hands.map(c=>c.points))].map(o=>o.map(c=>At(c,n,i))),a=new Set(e.people.map(o=>o.id));for(let[o,c]of this.active)a.has(o)||c.missing(t),(t-c.at>1.1||e.cut&&!a.has(o))&&(this.archive.push(c.export(c.at+.001)),this.active.delete(o));this.archive.length>48&&(this.archive.splice(0,8),this.trimmed=!0),this.live=[];for(let o of e.people){if(!e.cut&&o.n<2&&!this.active.has(o.id)&&this.active.size>0)continue;let c=this.active.get(o.id)??new ri(o.id);c.add(o,e,r),c.at===t&&(this.active.set(o.id,c),this.live.push(o.id))}this.live.length&&this.detected++,this.peak=Math.max(this.peak,this.live.length),(!this.active.has(this.selected)||this.live.length&&t-this.active.get(this.selected)?.at>.35)&&(this.selected=this.live.slice().sort((o,c)=>this.active.get(o).last.x-this.active.get(c).last.x)[0]??null)}sound(e,t){this.voice.feed(e,t)&&this.voice.samples.length>22500&&(this.voice.samples.splice(0,1500),this.voiceTrim=!0)}state(e,t){let n=this.latency.length?this.latency.reduce((h,u)=>h+u,0)/this.latency.length:0,i=e-this.at,r=Y(n*.0028+.105,.36,.88),a=this.at>=0&&i<=r?this.at:e,o=Array.from(this.active.values()).map(h=>h.state(a,t)),c=o.find(h=>h.id===this.selected),l=o.filter(h=>h.visible).sort((h,u)=>h.x-u.x);return{t:e,sampleTime:a,origin:this.origin,size:this.size??[16,9],shown:l,selected:c,peak:this.peak,count:l.length,ambiguous:this.blocked,over:this.over,frames:this.frames,ms:this.latency.length?Math.round(this.latency.reduce((h,u)=>h+u,0)/this.latency.length):0,voice:this.voice.summary(e),audio:this.voice.samples.slice(-159),pauses:this.voice.pauses.slice(-6),practice:t}}report(e){return{format:"SpeakKai / Speaker Lens 1",sourceStart:this.origin,seconds:ne(e,3),frameSize:this.size,note:"Per-shot tracks use position only. Time in seconds from sourceStart. Angles in degrees, estimated from a single camera, unmirrored. No identification. Missing = unknown. Expression labels describe visible patterns only. Profile ranges are approximate magnitudes with direction in the original picture. Profile outlines and eye/nose/mouth are normalized image coordinates. A projected reference provides context only. The voice track is shared. Pace = detected vocal peaks/s. Units: lip, alar and cheeks = % of eye span. Near eye = % of lid width. Ear line = degrees. Opening = palm widths, sweep/span/reach = face widths, tip gap = pixels in 112px tall picture.",frames:this.frames,framesWithFaces:this.detected,peakTracks:this.peak,uncertainHandObservations:this.ambiguous,tracksTrimmed:!!this.trimmed,speakers:[...this.archive,...Array.from(this.active.values()).map(t=>t.export(e))],sound:{...this.voice.export(e),seriesTrimmed:!!this.voiceTrim}}}};var _=s=>document.getElementById(s),q=(s,e,t)=>{let n=document.createElement(s);return n.textContent=e,t.append(n),n},Oo=(s,e)=>{_(s).querySelector("span").textContent=M(e)},ji=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),mn=class{constructor(e){this.app=e,this.angle={x:45,y:0,follow:!1},this.bind();let t;try{t=localStorage.getItem("speakkai.geo.lang")}catch{}this.changeLanguage(t==="zh"?"zh":"en")}bind(){_("help").onclick=()=>_("info").showModal();for(let n of document.querySelectorAll("[data-close]"))n.onclick=()=>n.closest("dialog").close();_("cn").onclick=()=>this.changeLanguage("zh",!0),_("en").onclick=()=>this.changeLanguage("en",!0);for(let n of document.querySelectorAll("#views button"))n.onclick=()=>this.view(n.dataset.view);let e=_("mesh"),t=null;e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),t=[n.clientX,n.clientY]},e.onpointermove=n=>{if(!t||!e.hasPointerCapture(n.pointerId))return;let[i,r]=t;t=[n.clientX,n.clientY],this.rotate((t[0]-i)*.58,(t[1]-r)*.58)},e.onlostpointercapture=()=>{t=null},e.onkeydown=n=>{let i={ArrowLeft:[-7,0],ArrowRight:[7,0],ArrowUp:[0,-7],ArrowDown:[0,7],Home:[0,0]}[n.key];i&&(n.preventDefault(),n.key==="Home"?this.view("0"):this.rotate(...i))},_("details").ontoggle=()=>{this.lastLog=null,this.app.repaint()},_("target").onchange=()=>this.app.repaint(),_("mirror").onchange=()=>{this.peopleKey=null,this.app.repaint()},window.addEventListener("resize",()=>this.app.repaint())}view(e){this.angle={x:e==="live"?0:+e,y:0,follow:e==="live"},this.app.repaint()}rotate(e,t){let n=this.angle;if(n.follow){let i=this.app.state().selected?.model;n.x=(i?.yaw??(i?.coarse?i.dir*(i.range[0]+i.range[1])*.5:0))*(_("mirror").checked?-1:1),n.y=-(i?.pitch??0),n.follow=!1}n.x=Y(n.x+e,-108,108),n.y=Y(n.y+t,-53,53),this.app.repaint()}changeLanguage(e,t=!1){if(ui(e),t)try{localStorage.setItem("speakkai.geo.lang",e)}catch{}let n=_("target").value;_("target").replaceChildren(new Option(M("Free practice"),""),...Object.keys(xt).map(i=>new Option(M(i),i))),_("target").value=n,_("guide").replaceChildren();for(let[i,r]of di())q("h3",i,_("guide")),q("p",r,_("guide"));_("help").setAttribute("aria-label",M("Help")),this.peopleKey=null,this.lastLog=null,this.update(),this.app.ui&&this.app.repaint()}update(){let e=this.app,t=!!e.kind,n=e.kind==="camera",i=e.kind==="file",r=e.busy,a=e.locked,o=!!e.recording||e.finalizing||!!e.cancelRender,c=(u,d,f=!1)=>{_(u).hidden=!d,_(u).disabled=!!f};c("start",!t,r||o||e.testing),c("load",!t,r||o||e.testing),c("endSource",t||r,e.finalizing),_("endSource").textContent=M(r?"Cancel":n?"Camera off":"Close video"),_("micLabel").hidden=i,_("mic").disabled=t||r;for(let u of["multi","reach"])_(u).disabled=t||r;_("intro").hidden=t,_("player").hidden=!i,_("micLabel").title=M("Enable the microphone before starting."),_("seek").title=M("Seek to start a new take"),_("seek").disabled=o,_("play").disabled=o,_("play").textContent=M(e.done?"Replay":e.running?"Pause":"Play"),_("listen").textContent=M(e.audible?"Sound on":"Sound off"),_("limit").disabled=o||r,_("restart").disabled=!t||o||r,_("pause").disabled=!t||o||r||e.done,_("format").disabled=o,_("rec").disabled=!t||!e.canRecord||e.finalizing||r||!!e.cancelRender,_("rec").classList.toggle("active",!!e.recording),Oo("rec",e.recording?"Stop recording":"Record"),_("recBadge").hidden=!e.recording,_("name").textContent=M(e.done?"Finished":e.running?n?"Live":"Video":t?"Paused":r?"Starting":"Studio"),_("led").className="led"+(e.recording?" rec":e.running?" active":""),_("notice").hidden=!e.message,_("notice").className="notice"+(e.error?" error":""),_("notice").textContent=M(e.message),_("tested").textContent=M(e.tested),_("verify").disabled=!!(t||r||e.testing);let l=!!e.cancelRender;_("render").hidden=!(l||e.retryTake||e.original),_("retry").hidden=l||!e.retryTake,_("cancel").hidden=_("progress").hidden=!l,_("renderLabel").textContent=l?M("Export")+"  "+(e.retryTake?.width===3840?"4K":"1080p")+"  ·  "+(e.percent??0)+"%":e.retryTake?M("Retry export"):M("Export complete"),_("saveSource").hidden=!e.original;let h=e.lastMovie;_("saveMovie").hidden=_("review").hidden=!h,h&&(_("saveMovie").textContent=M("Download")+" "+h.ext.toUpperCase(),_("movieText").textContent=h.w+" × "+h.h+"  ·  "+Z(h.elapsed,2)+" s  ·  "+M(h.audio?"Audio included":"Recorded without sound"))}draw(e){let t=this.app,n=e.selected,i=n?.model,r=t.kind||t.done?i:Ge,a=_("mirror").checked,o=r===Ge,c=t.top,l=this.angle;_("video").classList.toggle("flip",a),_("still").classList.toggle("flip",a);let h=Number.isFinite(t.limit)?Math.max(0,t.limit-e.t):1/0;_("time").textContent=Oe(e.t)+(Number.isFinite(h)?" / "+t.limit+"s":""),_("quality").textContent=e.frames&&e.ms?e.size[0]+" × "+e.size[1]+"  ·  "+e.ms+" ms":"",t.recording&&(_("recBadge").textContent="● REC   "+Oe(e.t,1)),t.kind==="file"&&(_("position").textContent=Oe(_("video").currentTime,0)+" / "+Oe(_("video").duration,0),(document.activeElement!==_("seek")||!t.scrub)&&(_("seek").value=_("video").currentTime)),_("log").disabled=!(e.frames||e.voice.coverage),_("snap").disabled=!(t.kind&&e.frames),_("obj").disabled=!i||!c||i.cropped||i.weak||i.covered,_("origin").textContent=o?M("Reference"):i?M(i.reason)+(i.template?"  ✓":""):M("No track"),_("origin").title=M(i?.template?"With front reference":"Hold facing forward first"),_("geometry").textContent=sn(n,o);for(let g of document.querySelectorAll("#views button"))ji(g,l.follow?g.dataset.view==="live":l.x===Number(g.dataset.view)&&!l.y);let u=o?[[M("Rotation"),Xe(l.x)]]:nn(i).map(([g,v],y)=>[M(g),y===0?at(i):Xe(v)]),d=u.flat().join();if(d!==this.anglesKey){this.anglesKey=d,_("angles").replaceChildren();for(let[g,v]of u){let y=q("div","",_("angles"));q("small",g,y),q("b",v,y)}}let f=[n?.id,n?.row?.t,i?.segment,a,l.x,l.y,l.follow,o,_("mesh").clientWidth,_("mesh").clientHeight].join();f!==this.meshKey&&(this.meshKey=f,rt(_("mesh"),Mt,r,c,l,a)),_("handcount").textContent=n?.g?.n?21*n.g.n+"  ·  "+(n.g.n===1?M("Hand in view"):M("Hands in view")):M("21 points per hand"),_("goal").textContent=rn(e),_("advice").textContent=an(e),_("voicestatus").textContent=M(e.voice.on?e.peak>1?"Shared audio":t.kind==="file"?"File audio":"One voice track":t.kind==="file"?"No sound":"Mic off"),_("speech").textContent=e.voice.on?on(e):M(t.kind==="file"?"Voice analysis off":"Choose microphone before starting"),rt(_("expression"),Qt,e),rt(_("voice"),tn,e),rt(_("gesture"),en,e,a);let p=a?e.shown.slice().reverse():e.shown;document.querySelector(".tracks").classList.toggle("empty",!t.kind&&!t.done),_("count").textContent=M("Speakers")+"   "+e.count+" / "+(t.group?4:1),_("trackNote").textContent=M(e.over?"Limit reached":e.ambiguous?"Other hands unassigned":e.count>1?"Tap a speaker · shared sound":e.count?"Separate tracks · shared sound":"Looking for faces"),_("trackNote").title=M("Separate tracks · shared sound");let x=p.map(g=>g.id).join(",");if(this.peopleKey!==x){this.peopleKey=x,_("people").replaceChildren();for(let g of p){let v=q("button","",_("people"));v.className="track",v.style.setProperty("--accent",st(g.id)),q("canvas","",v);let y=q("span","",v);q("b","",y),q("small","",y),q("canvas","",v),v.onclick=()=>{t.session.selected=g.id,this.lastLog=null,this.meshKey=null,t.repaint()}}}p.forEach((g,v)=>{let y=_("people").children[v];ji(y,g.id===n?.id),y.querySelector("b").textContent=M("Speaker")+" "+g.id+"   ·   "+at(g.model),y.querySelector("small").textContent=M(g.label||g.model.reason)+"   /   "+M(g.g?.label||(g.seen?.length?"Hand in view":"No hand in view"));let T=g.row.t+":"+y.clientWidth;if(y.dataset.key!==T){y.dataset.key=T;for(let[w,S]of Array.from(y.querySelectorAll("canvas")).entries())rt(S,bt,g,c,a,e.size[0]/e.size[1],w===1)}}),_("details").open&&this.details(e)}details(e){let t=[e.selected?.id,Math.round(e.t*4),e.frames].join();if(t===this.lastLog||_("history").contains(document.activeElement))return;this.lastLog=t;let n=e.selected;_("regions").replaceChildren(),ln(n).forEach(([h,u],d)=>{let f=q("div",M(h),_("regions"));q("b",u==null?"—":Z(u,1)+(d===5?"°":"%"),f)});let i=_("history");i.replaceChildren();let r=h=>{let u=q("div","",i);return q("b",M(h),u),u},a=r("Tracked time");for(let h of n?.history?.share??[])q("p",M(h.label)+"  ·  "+Z(h.seconds,2)+" s  ·  "+yt(h.percent),a);n?.history?.share.length||q("p","—",a);let o=h=>Oe(h+e.origin,1),c=(h,u,d=!1)=>{let f=r(h);u?.length||q("p","—",f);for(let p of[...u??[]].reverse()){let m=q("p",o(p.start)+"   "+M(p.label||p.cue||"Missing")+"  ·  "+Z(p.duration,2)+" s",f);if(d){let x=q("select","",m);x.setAttribute("aria-label",M("Pauses")+" "+o(p.start));for(let g of ii)x.add(new Option(M(g),g));x.value=p.tag,x.onchange=()=>this.app.session.voice.tag(p.id,x.value),x.onblur=()=>{this.lastLog=null}}}return f},l=c("Expression history",n?.history?.recent);if(n?.events.length){q("p",M("Brief changes"),l);for(let h of n.events)q("p",o(h.start)+" "+M(h.label)+" · "+Z(h.duration,2)+" s",l)}c("Gestures",n?.moves),c("Pause log",e.pauses,!0)}};var Qi=()=>performance.now()/1e3,ai=(s,e)=>Object.assign(document.createElement("canvas"),{width:s,height:e}),D=_("video"),Rt=s=>s?.getTracks().forEach(e=>e.stop()),It=(s,e)=>setTimeout(e,s),ko=s=>new Promise(e=>setTimeout(e,s)),oi=(s,e,t)=>new Promise(n=>{let i=_("confirm");_("question").textContent=M(s),_("reason").textContent=M(e),_("yes").textContent=M(t),i.returnValue="",_("yes").onclick=()=>i.close("yes"),_("no").onclick=()=>i.close("no"),i.onclose=()=>n(i.returnValue==="yes"),i.showModal()}),Bo=(s,e)=>new Promise((t,n)=>{if(e.aborted)return n();if(s.readyState>=2&&s.videoWidth)return t();let i=!1,r=l=>{i||(i=!0,clearTimeout(c),s.removeEventListener("loadeddata",a),s.removeEventListener("error",o),e.removeEventListener("abort",o),l())},a=()=>r(t),o=()=>r(n),c=It(18e3,o);e.addEventListener("abort",o,{once:!0}),s.addEventListener("loadeddata",a,{once:!0}),s.addEventListener("error",o,{once:!0})}),li=class{constructor(){this.running=!1,this.kind=null,this.done=!1,this.busy=!1,this.elapsed=0,this.seq=0,this.epoch=0,this.token=0,this.canRecord=!!ot(),this.offline=!!(window.VideoEncoder&&window.VideoDecoder&&window.OffscreenCanvas),this.group=!0,this.limit=1/0,this.session=new Ct,this.lastUpdate=0,this.message="",this.error=!1,this.ui=new mn(this),this.bind(),this.reset(!1)}bind(){_("start").onclick=()=>this.open(null),_("load").onclick=()=>_("file").click(),_("file").onchange=e=>{let t=e.target.files?.[0];e.target.value="",t&&this.open(t)},_("verify").onclick=()=>this.verify(),_("endSource").onclick=()=>this.close(),_("pause").onclick=()=>this.finish(),_("restart").onclick=()=>this.restart(),_("rec").onclick=()=>this.recording?this.finish():this.beginRecord(),_("play").onclick=()=>this.toggle(),_("listen").onclick=()=>this.sound(!this.audible),_("seek").oninput=()=>{this.kind!=="file"||this.recording||this.finalizing||(this.scrub=!0,this.pauseFile(),this.invalidate(),_("position").textContent=_("seek").value+" s")},_("seek").onchange=async()=>{if(this.kind!=="file"||this.recording||this.finalizing)return;let e=+_("seek").value;if(this.scrub=!1,!await this.allowReset()){this.repaint();return}this.seek(e,!1)},_("limit").onchange=()=>{if(this.recording||this.finalizing)return;let e=+_("limit").value||1/0;this.kind&&(this.done||this.t()>e)?this.notify("New length applies on restart."):(clearTimeout(this.exact),this.limit=e,this.running&&this.kind==="camera"&&Number.isFinite(e)&&(this.exact=It(1e3*(e-this.t()),()=>this.finish(e)))),this.repaint()},_("multi").onchange=()=>{this.group=_("multi").checked,this.repaint()},_("log").onclick=()=>{let e=this.session.report(this.t());e.practice=_("target").value||null,un(new Blob([JSON.stringify(e)],{type:"application/json"}),"Speaker-Lens-"+lt()+".json"),this.savedFrame=this.session.frames},_("obj").onclick=()=>{let e=this.state(),t=e.selected;if(!t?.model||!this.top||_("obj").disabled)return;let n="# Track "+t.id+" at "+(e.origin+t.t).toFixed(3)+" seconds. Yaw "+t.model.yaw+` degrees.
`+Fi(t.model,this.top);un(new Blob([n],{type:"text/plain"}),"Face-"+t.id+"-"+lt()+".obj")},_("snap").onclick=()=>{if(!this.kind)return;let e=ai(3840,2160);this.compose(e,this.state()),e.toBlob(t=>{t&&un(t,"Speaker-Lens-"+lt()+".png")})},_("retry").onclick=()=>this.exportTake(this.retryTake),_("cancel").onclick=()=>this.cancelRender?.(),_("saveSource").onclick=()=>{this.original&&(this.original.saved=!0)},_("review").onclick=()=>{!this.lastMovie||this.recording||(this.kind==="file"&&this.pauseFile(),_("playback").src=this.lastMovie.url,_("movie").showModal())},_("movie").onclose=()=>{_("playback").pause(),_("playback").removeAttribute("src"),_("playback").load()},_("saveMovie").onclick=()=>{this.lastMovie&&(this.lastMovie.saved=!0)},D.onended=()=>{this.kind==="file"&&this.running&&this.finish(Math.max(0,D.duration-this.session.origin))},D.onerror=()=>{this.kind==="file"&&!this.busy&&this.close("Choose a playable video file.")},window.addEventListener("pagehide",()=>{this.close(),this.engine?.terminate(),this.context?.close().catch(()=>{}),this.context=null,this.fileSource=null,this.fileGain=null,this.fileDest=null,this.audioLoaded=!1}),window.addEventListener("beforeunload",e=>{(this.recording||this.finalizing||this.cancelRender||this.retryTake||this.lastMovie&&!this.lastMovie.saved||this.session.frames>=2&&this.savedFrame!==this.session.frames&&this.t()>=.65)&&(e.preventDefault(),e.returnValue="")}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.recording&&this.finish(),this.kind==="file"&&this.pauseFile())})}uiTime(){return this.kind==="file"?Math.max(0,D.currentTime-this.session.origin):this.running?Math.max(0,Qi()-this.base):this.elapsed}t(){return this.running?Math.min(this.limit,this.uiTime()):this.elapsed}state(){return this.session.state(this.t(),_("target").value)}repaint(){this.ui.draw(this.state())}notify(e="",t=!1){this.message=e,this.error=t,this.ui.update()}invalidate(){this.epoch++,this.nextReset=!0,this.lastSent=-1,cancelAnimationFrame(this.timer),clearTimeout(this.exact),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0})}reset(e=!0,t=0){this.invalidate(),this.running=!1,this.done=!1,this.elapsed=0,this.savedFrame=0,this.lastUpdate=0,this.session=new Ct(e&&!!this.tap&&!!this.audioTrack(),t),this.ui.lastLog=null,this.ui.peopleKey=null,this.ui.meshKey=null,this.limit=+_("limit").value||1/0,_("still").hidden=!0,_("still").width=1,_("still").height=1,this.notify(),this.repaint()}release(){this.token++,this.abort?.abort(),this.abort=null,this.engine?.terminate(),this.engine=null,this.pending=null,this.ready=!1,this.transfer=null,this.reader=null,this.frameErrors=0,this.rejectBoot?.(Error("closed")),this.rejectBoot=null,clearTimeout(this.bootTimeout),clearTimeout(this.frameTimeout)}async boot(e=!1){this.release();let t=new Worker("./detector.js");return this.engine=t,new Promise((n,i)=>{let r=a=>{if(this.engine===t){if(!this.ready){i(Error("model"));return}if(e){i(Error("check"));return}this.close("Tracking paused. Restart the source to try again.")}};this.rejectBoot=i,this.bootTimeout=It(95e3,r),t.onerror=r,t.onmessage=async({data:a})=>{if(t===this.engine)if(a.type==="phase"){let o={face:"Loading face model…",hand:"Loading hand model…",body:"Loading pose model…"}[a.part];e?(this.tested=o,this.ui.update()):this.notify(o)}else if(a.type==="ready")if(this.top=a.top,this.pose=a.pose,e)try{let o=await createImageBitmap(ai(320,200));t.postMessage({type:"sample",seq:0,time:0,image:o,reset:!0,reach:!1,limit:1},[o])}catch{r()}else this.ready=!0,clearTimeout(this.bootTimeout),this.rejectBoot=null,n();else if(a.type==="frame"){if(e)return clearTimeout(this.bootTimeout),this.rejectBoot=null,a.count?r():n();let o=this.pending;if(!o||o.seq!==a.seq)return;this.pending=null,clearTimeout(this.frameTimeout),o.epoch===this.epoch&&this.kind&&a.time<=this.t()+.04?(this.session.add(a),this.recording?.take?.add(this.session.state(a.time,_("target").value),this.ui.angle,_("mirror").checked),this.lastUpdate=0,this.running&&this.t()<this.limit&&this.t()-this.lastSent>=.036&&this.sample(this.t()),this.repaint(),this.encodeTick(this.t())):this.kind&&!this.running&&!this.done&&!this.scrub&&this.sample(this.t())}else a.type==="problem"&&r(a)},t.postMessage({type:"start"})})}async verify(){if(!(this.kind||this.testing||this.busy)){this.testing=!0,this.tested="Loading on-device tracking…",this.ui.update(),_("start").disabled=_("load").disabled=!0;try{await this.boot(!0),this.tested="Tracking engine ready"}catch{this.tested="Tracking could not start. Check the connection or try a current browser."}finally{this.release(),this.testing=!1,this.ui.update()}}}async sample(e){if(this.pending||!this.ready||!this.kind||this.scrub||D.seeking||D.readyState<2||e-this.lastSent<.036)return;let t=this.pending={epoch:this.epoch,seq:++this.seq};this.lastSent=e;try{let i=D.videoWidth,r=D.videoHeight,a=Math.min(1,2560/Math.max(i,r)),o=Math.round(i*a),c=Math.round(r*a);if((!this.transfer||this.transfer.width!==o||this.transfer.height!==c)&&(this.transfer=new OffscreenCanvas(o,c),this.reader=this.transfer.getContext("2d",{willReadFrequently:!0,alpha:!1})),!this.reader)throw Error("Frame buffer");this.reader.drawImage(D,0,0,o,c);let l=this.transfer.transferToImageBitmap();if(t!==this.pending||this.epoch!==t.epoch||!this.engine){l.close(),this.pending===t&&(this.pending=null);return}this.engine.postMessage({type:"sample",seq:t.seq,time:e,image:l,reset:this.nextReset,reach:_("reach").checked,limit:this.group?4:1},[l]),this.frameTimeout=It(1e4,()=>{this.pending===t&&this.close("Tracking paused. Restart the source to try again.")}),this.nextReset=!1,this.frameErrors=0}catch(n){this.kind&&t===this.pending&&(this.pending=null,++this.frameErrors>=3&&(console.error("Video frame unavailable",n.name),this.close("Tracking paused. Restart the source to try again.")))}}audioTrack(){return this.kind==="camera"?this.stream?.getAudioTracks()?.[0]:this.kind==="file"?this.fileDest?.stream?.getAudioTracks()[0]:null}sound(e){this.audible=!!e,this.fileGain?this.fileGain.gain.value=e?1:0:this.kind==="file"&&(D.muted=!e),this.ui.update()}async setupAudio(e){let t=this.context;if(!t||t.state==="closed")return;let n=this.token;await t.resume().catch(()=>{}),n===this.token&&(e&&(this.fileSource||(this.fileSource=t.createMediaElementSource(D),this.fileGain=t.createGain(),this.fileGain.gain.value=0,this.fileSource.connect(this.fileGain),this.fileGain.connect(t.destination)),this.fileDest=t.createMediaStreamDestination(),this.fileSource.connect(this.fileDest),this.sound(!1),D.muted=!1),this.audioTrack()&&(this.audioLoaded||(await t.audioWorklet.addModule("./voice.js"),this.audioLoaded=!0),n===this.token&&(this.audioSource=e?this.fileSource:t.createMediaStreamSource(this.stream),this.tap=new AudioWorkletNode(t,"stage-voice",{channelCount:1,channelCountMode:"explicit",outputChannelCount:[1]}),this.tap.port.onmessage=({data:{id:i,t:r,b:a,pcm:o}})=>{if(!this.running||i!==this.epoch||!this.session.voice.on)return;let c=this.audioBase+r,l=this.t();if(c>l+.19||c+.04>this.limit+.001){l>=this.limit&&this.finish(this.limit);return}if(this.kind==="file"&&Math.abs(c-this.t())>.23){this.audioStart();return}this.session.sound(c,a);let h=this.recording;if(h?.capture?.pcm&&o){let u=Math.round(this.limit*this.context.sampleRate),d=Math.min(o.length,Math.max(0,u-h.samples));d>0&&(h.capture.pcm(d===o.length?o:o.subarray(0,d)),h.samples+=d)}if(l>=this.limit){this.finish(this.limit);return}this.pending||this.sample(l),h&&this.encodeTick(l)},this.audioSource.connect(this.tap),this.tap.connect(t.destination))))}audioStart(){this.tap&&(this.audioBase=this.t(),this.tap.port.postMessage({id:this.epoch,origin:Math.round(this.context.currentTime*this.context.sampleRate),start:!0,encode:!1}))}stopAudio(){if(this.sound(!1),this.tap){this.tap.port.onmessage=null,this.tap.port.close(),this.tap.disconnect();try{this.audioSource?.disconnect(this.tap)}catch{}}if(this.tap=null,this.audioSource=null,this.fileDest){try{this.fileSource?.disconnect(this.fileDest)}catch{}Rt(this.fileDest.stream),this.fileDest=null}this.context?.state==="running"&&this.context.suspend().catch(()=>{})}async open(e){if(this.kind||this.busy||this.testing||!await this.allowReset())return;this.busy=!0,this.tested="",this.notify("Loading on-device tracking…");let t=!e&&_("mic").checked;if((e||t)&&window.AudioContext)try{this.context??=new AudioContext,this.context.resume().catch(()=>{})}catch{}let n=this.boot(),i=this.token,r=()=>i===this.token,a="Tracking could not start. Check the connection or try a current browser.";try{if(await n,!r())return;if(this.abort=new AbortController,this.group=_("multi").checked,D.muted=!0,D.playsInline=!0,e)a="Choose a playable video file.",this.sourceFile=e,this.fileURL=URL.createObjectURL(e),D.src=this.fileURL,D.load();else{a="No camera signal. Check the device or open a video.",this.notify("Waiting for camera");let c=navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);if(!c)throw Error();let l;try{l=await c({video:{facingMode:"user",width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:!1})}catch(h){throw["NotAllowedError","SecurityError"].includes(h.name)&&(a="Camera access was blocked. Allow it for this site or open a video."),h}if(!r()){Rt(l);return}if(this.stream=l,t){a="Microphone unavailable. Allow it or turn off Microphone, then start again.";let h=await c({video:!1,audio:{channelCount:1,autoGainControl:!1,noiseSuppression:!1,echoCancellation:!1}});if(!r()){Rt(h);return}if(!h.getAudioTracks().length)throw Rt(h),Error();for(let u of h.getAudioTracks())l.addTrack(u)}a="No camera signal. Check the device or open a video.";for(let h of l.getTracks())h.onended=()=>{r()&&this.close(h.kind==="audio"?"Microphone disconnected. Recording stopped.":"Camera disconnected. The last take is available below.")};D.srcObject=l,await D.play()}if(!r()||(await Bo(D,this.abort.signal),!r()))return;if(e&&!Number.isFinite(D.duration))throw Error();this.kind=e?"file":"camera";let o=!1;if(e||t)try{await this.setupAudio(!!e)}catch{o=!0}if(!r())return;this.busy=!1,this.reset(),this.ui.view("live"),e?(_("seek").max=D.duration,await this.seek(0,!1,!0)):this.run(),o&&this.notify("Live sound analysis is unavailable in this browser.")}catch{r()&&this.close(a)}}close(e=""){(this.running||this.recording)&&this.finish(),this.invalidate(),this.release(),this.busy=this.scrub=!1,this.stopAudio(),Rt(this.stream),this.stream=null,this.kind=null,D.pause(),D.muted=!0,D.srcObject=null,D.removeAttribute("src"),D.load(),this.fileURL&&URL.revokeObjectURL(this.fileURL),this.fileURL=null,this.sourceFile=null,_("still").hidden=!0,_("still").width=1,_("still").height=1,this.done=!!this.session.frames,this.done||this.ui.view("45"),this.notify(e,!!e),this.repaint()}run(){if(!this.kind||this.running)return;this.running=!0,this.base=Qi()-this.elapsed,this.done=!1,this.audioStart();let e=this.limit-this.t();if(Number.isFinite(e)&&this.kind==="camera"){let n=this.epoch;this.exact=It(e*1e3,()=>{this.running&&n===this.epoch&&this.finish(this.limit)})}this.notify();let t=()=>{if(!this.running)return;let n=this.t(),i=performance.now();if(n>=this.limit)return this.finish(this.limit);this.sample(n),i-this.lastUpdate>85&&(this.repaint(),this.lastUpdate=i),this.recording&&!this.tap&&this.encodeTick(n),this.timer=requestAnimationFrame(t)};t()}async startFile(){if(this.kind!=="file"||this.busy)return;let e=this.epoch;try{if(await this.context?.resume().catch(()=>{}),this.kind!=="file"||e!==this.epoch)return;await D.play(),this.kind==="file"&&!D.paused&&e===this.epoch&&this.run()}catch{e===this.epoch&&(this.recording&&this.finish(),this.notify("Tap to play"))}}pauseFile(){this.kind!=="file"||this.recording||(this.elapsed=this.t(),this.running=!1,D.pause(),cancelAnimationFrame(this.timer),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0}),this.ui.update(),this.repaint())}async toggle(){return this.running?this.pauseFile():this.done?this.restart():this.startFile()}async seek(e,t,n=!1){if(this.kind!=="file")return;D.pause(),e=Math.min(Math.max(0,e),Math.max(0,D.duration-.01)),this.reset(!0,e);let i=this.epoch;if(n||Math.abs(D.currentTime-e)>1e-4||D.seeking){let r=new Promise(a=>D.addEventListener("seeked",a,{once:!0}));D.currentTime=e,await Promise.race([r,ko(3e3)])}i!==this.epoch||this.kind!=="file"||(this.sample(0),this.repaint(),t&&await this.startFile())}async allowReset(){return this.session.frames<2||this.savedFrame===this.session.frames||this.t()<.65?!0:oi("Start a new take?","This clears the current measurements. Save the report first to keep them.","Start over")}async restart(){if(!(!this.kind||this.recording||this.finalizing)&&await this.allowReset()){if(this.kind==="file")return this.seek(0,!0);this.kind&&(this.reset(),this.run())}}finish(e=this.t()){if(!(!this.kind||this.done)){if(this.elapsed=Math.min(e,this.limit),this.running=!1,this.done=!0,cancelAnimationFrame(this.timer),clearTimeout(this.exact),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0}),this.kind==="file"&&D.pause(),this.kind==="camera"&&D.videoWidth){let t=_("still");t.width=D.videoWidth,t.height=D.videoHeight;try{t.getContext("2d").drawImage(D,0,0),t.hidden=!1}catch{}}if(this.recording){let t=this.recording;this.recording=null,this.finalizing=!0,t.elapsed=this.elapsed,this.notify("Finishing recording…"),t.take?t.take.stop(t.elapsed,this.session.voice):(this.compose(t.canvas,this.state()),t.capture.stop())}else this.ui.update();this.repaint()}}encodeTick(e){let t=this.recording;!t?.capture||!this.running||e>=this.limit||(t.capture.wants?!t.capture.wants(e):performance.now()-t.last<31)||(this.compose(t.canvas,this.state()),t.last=performance.now(),t.capture.frame?.(e),t.capture.stream?.getVideoTracks()?.[0]?.requestFrame?.())}compose(e,t){Gi(e,_("still").hidden?D:_("still"),t,this.top,this.ui.angle,_("mirror").checked)}movieReady(e){this.lastMovie&&URL.revokeObjectURL(this.lastMovie.url),this.lastMovie={...e,url:URL.createObjectURL(e.blob),saved:!1},_("saveMovie").href=this.lastMovie.url,_("saveMovie").download="Speaker-Lens-"+lt()+"."+e.ext}exportTake(e){!e?.file||this.cancelRender||(this.retryTake===e&&(e.width=+_("format").value),this.original&&URL.revokeObjectURL(this.original.url),this.original=null,e.extension&&(this.original={url:URL.createObjectURL(e.file)},_("saveSource").href=this.original.url,_("saveSource").download="Original-"+lt()+"."+e.extension),this.retryTake=e,this.percent=_("progress").value=0,this.cancelRender=qi(e,t=>{this.percent=t,_("progress").value=t,_("renderLabel").textContent=M("Export")+"  "+(e.width===3840?"4K":"1080p")+"  ·  "+t+"%"},(t,n)=>{this.cancelRender=null,t?.blob?(this.movieReady(t),this.retryTake=null,this.notify(e.limit?"Recording stopped at the browser size limit.":"Recording saved in this tab. Download before leaving.")):this.notify(n==="cancel"?"Export canceled. Retry or save your source.":n==="codec"?"Encoding unavailable. Keep the original.":"Export failed. Retry at 1080p or keep the original.",n!=="cancel")}),this.notify())}async beginRecord(){if(!this.kind||this.recording||this.busy||this.finalizing)return;let e=this.token;if((this.retryTake||this.lastMovie&&!this.lastMovie.saved)&&!await oi("Replace unsaved recording?","Download the previous video before recording again if you want to keep it.","Replace"))return;let t=this.audioTrack();if(!t&&!await oi("Record without sound?","Your microphone is off. Cancel to turn it on before starting the camera.","Record silently")||!await this.allowReset()||e!==this.token||(this.kind==="file"?await this.seek(this.done?0:D.currentTime,!1):this.reset(),!this.kind||e!==this.token))return;let n=+_("format").value,i={last:-1,elapsed:0};if(this.offline){let r=new dn({file:this.sourceFile,offset:this.session.origin,width:n,top:this.top});try{r.start(this.stream,!!t,a=>{if(this.finalizing=!1,!a.file)return this.notify("Recording failed. Try 1080p in a current browser.",!0);this.exportTake(a)},()=>{r.limit=!0,this.finish()}),i.take=r,this.recording=i,this.retryTake&&(this.retryTake=null),this.ui.update(),this.kind==="file"?await this.startFile():this.run();return}catch{r.release()}}if(i.canvas=ai(n,n*9/16),!(!this.kind||this.recording||this.token!==e))try{this.compose(i.canvas,this.state());let r=o=>{this.recording===i&&(this.recording=null,this.finish()),this.finalizing=!1,o.blob&&this.movieReady({...o,elapsed:i.elapsed}),i.canvas.width=1,i.canvas.height=1,this.notify(o.error?"Recording failed. Try 1080p in a current browser.":i.limit?"Recording stopped at the browser size limit.":"Recording saved in this tab. Download before leaving.",o.error)},a=()=>{i.limit=!0,this.finish()};i.capture=Wi(i.canvas,t,r,a),i.capture.stream.getVideoTracks()[0]?.requestFrame?.(),this.recording=i,this.ui.update(),this.kind==="file"?await this.startFile():this.run()}catch{this.kind==="camera"&&this.run(),this.notify("Recording failed. Try 1080p in a current browser.",!0)}}};new li;})();
