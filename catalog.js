window.catalog = [
  {
    "id": "video",
    "name": "视频质检工具",
    "alias": "VideoQC",
    "summary": "批量检查视频规格与解码错误，按结果分类整理。",
    "icon": 0,
    "status": "可下载",
    "link": "https://github.com/smdqymz123/VideoQC/releases/download/v1.0.0/VideoQC-v1.0.0-win-x64.zip",
    "checksum": "https://github.com/smdqymz123/VideoQC/releases/download/v1.0.0/SHA256SUMS.txt",
    "platform": "Windows x64",
    "size": "126.75 MiB",
    "version": "1.0.0",
    "date": "2026-12-14",
    "notes": "首次发布：递归目录检测、可选完整解码、分类移动与 JSONL 记录。默认保留原视频。",
    "guide": "完整解压 ZIP，保留 _internal 目录，双击 VideoQC.exe。无需另装 Python 或 FFmpeg。\n选择待检文件夹，设置交付标准。默认时长 10–600 秒、短边至少 1080 px、视频码率至少 8 Mbps、平均帧率至少 24 fps，画幅为 16:9 或 9:16。\n点击「开始质检」，在结果表查看原因。默认不移动视频，在待检文件夹上一级生成 JSONL 清单。",
    "faq": "如何自动分类？｜先备份重要素材。勾选「检查后自动分类移动」并选择待检目录以外的目标。合格文件不动，其余按不符合、损坏、无法检测分别归档。停止不会撤销已完成的移动。\n快速检测能发现所有坏帧吗？｜不能。快速检测主要核对参数，勾选完整解码可以发现更多解码错误，但耗时更久。\nWindows 提示发布者未知怎么办？｜此版本未签名。请核对下载来源和 SHA256，有疑虑请勿运行，无需关闭系统防护。",
    "feedback": "https://github.com/smdqymz123/VideoQC/issues"
  },
  {
    "id": "photo",
    "name": "拾光照片整理",
    "alias": "PhotoSort",
    "summary": "按人物和拍摄场景整理照片，减少逐张筛选的时间。",
    "icon": 1,
    "status": "开发中"
  },
  {
    "id": "rename",
    "name": "文件批量改名",
    "alias": "ExcelRenamer",
    "summary": "用 Excel 对照新旧文件名，确认后一次完成改名。",
    "icon": 2,
    "status": "开发中"
  },
  {
    "id": "movie",
    "name": "电影管理器",
    "alias": "MovieShelf",
    "summary": "浏览本地影片缩略图，从多个硬盘目录里找到想看的电影。",
    "icon": 3,
    "status": "开发中"
  }
]