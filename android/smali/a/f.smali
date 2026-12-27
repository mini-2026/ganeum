.class public final La/f;
.super Landroid/webkit/WebViewClient;
.source "SourceFile"


# instance fields
.field public final synthetic a:Lcom/ganeum/calc/MainActivity;


# direct methods
.method public constructor <init>(Lcom/ganeum/calc/MainActivity;)V
    .locals 0

    .line 1
    iput-object p1, p0, La/f;->a:Lcom/ganeum/calc/MainActivity;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .locals 4

    const/4 p1, 0x1

    .line 1
    iget-object p2, p0, La/f;->a:Lcom/ganeum/calc/MainActivity;

    iput-boolean p1, p2, Lcom/ganeum/calc/MainActivity;->b:Z

    iget-object p1, p2, Lcom/ganeum/calc/MainActivity;->c:Ljava/util/ArrayList;

    invoke-virtual {p1}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_0

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Ljava/lang/String;

    iget-object v2, p2, Lcom/ganeum/calc/MainActivity;->a:Landroid/webkit/WebView;

    const/4 v3, 0x0

    invoke-virtual {v2, v1, v3}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V

    goto :goto_0

    :cond_0
    invoke-virtual {p1}, Ljava/util/ArrayList;->clear()V

    return-void
.end method

.method public final shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .locals 1

    .line 1
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object p1

    invoke-virtual {p1}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    move-result-object p2

    const-string v0, "file"

    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    const/4 v0, 0x1

    if-eqz p2, :cond_0

    invoke-virtual {p1}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object p1

    const-string p2, "/android_asset/"

    invoke-virtual {p1, p2}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result p1

    xor-int/2addr p1, v0

    return p1

    :cond_0
    sget-object p2, Lcom/ganeum/calc/MainActivity;->h:[Ljava/lang/String;

    iget-object p2, p0, La/f;->a:Lcom/ganeum/calc/MainActivity;

    invoke-virtual {p2, p1}, Lcom/ganeum/calc/MainActivity;->f(Landroid/net/Uri;)V

    return v0
.end method

# 화면이 꺼진 사이 휴대폰이 앱 화면만 정리하면: 죽은 화면을 치우고 앱을 다시 띄운다 (앱이 꺼지지 않게)
.method public onRenderProcessGone(Landroid/webkit/WebView;Landroid/webkit/RenderProcessGoneDetail;)Z
    .locals 2

    invoke-virtual {p1}, Landroid/webkit/WebView;->getParent()Landroid/view/ViewParent;

    move-result-object v0

    instance-of v1, v0, Landroid/view/ViewGroup;

    if-eqz v1, :cond_0

    check-cast v0, Landroid/view/ViewGroup;

    invoke-virtual {v0, p1}, Landroid/view/ViewGroup;->removeView(Landroid/view/View;)V

    :cond_0
    invoke-virtual {p1}, Landroid/webkit/WebView;->destroy()V

    iget-object v0, p0, La/f;->a:Lcom/ganeum/calc/MainActivity;

    invoke-virtual {v0}, Landroid/app/Activity;->recreate()V

    const/4 v0, 0x1

    return v0
.end method
